"use server";

import { SITE } from "@/lib/site";

export type QuoteState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "phone" | "email" | "consent", string>>;
  values?: Record<"name" | "phone" | "email" | "city" | "type" | "message", string>;
};

const WORK_TYPES = [
  "Installation neuve",
  "Rénovation",
  "Mise aux normes",
  "Tableau électrique",
  "Borne de recharge (IRVE)",
  "Dépannage",
  "Éclairage / prises",
  "Domotique / VMC",
  "Autre",
];

function clean(v: FormDataEntryValue | null, max = 2000) {
  return String(v ?? "").trim().slice(0, max);
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function sendQuoteRequest(_prev: QuoteState, formData: FormData): Promise<QuoteState> {
  // Champ piège anti-robots : un humain ne le remplit jamais.
  if (clean(formData.get("website"))) {
    return { status: "success" };
  }

  const data = {
    name: clean(formData.get("name"), 120),
    phone: clean(formData.get("phone"), 30),
    email: clean(formData.get("email"), 160),
    city: clean(formData.get("city"), 120),
    type: clean(formData.get("type"), 60),
    message: clean(formData.get("message"), 4000),
    consent: formData.get("consent") === "on",
  };

  const errors: QuoteState["errors"] = {};
  if (data.name.length < 2) errors.name = "Indiquez votre nom.";
  if (data.phone.replace(/[^\d+]/g, "").length < 10) errors.phone = "Indiquez un numéro de téléphone valide.";
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "Adresse e-mail invalide.";
  if (!data.consent) errors.consent = "Votre accord est nécessaire pour que nous puissions vous recontacter.";
  if (Object.keys(errors).length) {
    const values = { name: data.name, phone: data.phone, email: data.email, city: data.city, type: data.type, message: data.message };
    return { status: "error", message: "Merci de vérifier les champs indiqués.", errors, values };
  }

  const type = WORK_TYPES.includes(data.type) ? data.type : "Non précisé";
  const rows: [string, string][] = [
    ["Nom", data.name],
    ["Téléphone", data.phone],
    ["E-mail", data.email || "—"],
    ["Ville", data.city || "—"],
    ["Type de travaux", type],
    ["Besoin", data.message || "—"],
  ];

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // Pas de service d'envoi configuré : en développement, on affiche la demande dans la console.
    if (process.env.NODE_ENV !== "production") {
      console.info("[devis] Nouvelle demande (RESEND_API_KEY absent, e-mail non envoyé) :", Object.fromEntries(rows));
      return { status: "success" };
    }
    console.error("[devis] RESEND_API_KEY manquant : la demande n'a pas pu être transmise.");
    return {
      status: "error",
      message: `L'envoi n'a pas fonctionné. Appelez-nous au ${SITE.phone} ou écrivez à ${SITE.email}.`,
    };
  }

  const html = `<h2>Nouvelle demande de devis</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.QUOTE_FROM_EMAIL ?? "Site E-CONNEX <site@e-connex.fr>",
        to: [process.env.QUOTE_TO_EMAIL ?? SITE.email],
        reply_to: data.email || undefined,
        subject: `Demande de devis – ${type} – ${data.name}${data.city ? ` (${data.city})` : ""}`,
        html,
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}`);
  } catch (err) {
    console.error("[devis] Échec d'envoi", err);
    return {
      status: "error",
      message: `L'envoi n'a pas fonctionné. Appelez-nous au ${SITE.phone} ou écrivez à ${SITE.email}.`,
    };
  }

  return { status: "success" };
}
