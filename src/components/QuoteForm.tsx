"use client";

import Link from "next/link";
import { useActionState } from "react";
import { sendQuoteRequest, type QuoteState } from "@/app/actions";
import { SITE } from "@/lib/site";

const TYPES = [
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

const initial: QuoteState = { status: "idle" };

const field =
  "mt-2 block w-full border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-subtle focus:border-ink focus:outline-none aria-[invalid=true]:border-danger";

export function QuoteForm({ defaultType, defaultCity }: { defaultType?: string; defaultCity?: string }) {
  const [state, action, pending] = useActionState(sendQuoteRequest, initial);

  if (state.status === "success") {
    return (
      <div role="status" className="border-l-4 border-ok bg-white p-8">
        <p className="label text-ok">Demande envoyée</p>
        <h3 className="mt-3 text-2xl font-semibold">Merci, votre demande est bien partie.</h3>
        <p className="mt-3 leading-relaxed text-muted">
          Nous vous rappelons rapidement aux heures d&apos;ouverture. Si c&apos;est urgent, appelez directement le{" "}
          <a href={SITE.phoneHref} className="link-underline font-semibold text-ink">
            {SITE.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  const err = state.errors ?? {};
  const v = state.values;

  return (
    <form action={action} noValidate className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className="text-sm font-semibold">
          Nom <span className="text-danger">*</span>
        </label>
        <input id="name" name="name" defaultValue={v?.name} autoComplete="name" required aria-invalid={!!err.name} aria-describedby={err.name ? "name-err" : undefined} className={field} />
        {err.name && <p id="name-err" className="mt-1.5 text-sm text-danger">{err.name}</p>}
      </div>
      <div>
        <label htmlFor="phone" className="text-sm font-semibold">
          Téléphone <span className="text-danger">*</span>
        </label>
        <input id="phone" name="phone" defaultValue={v?.phone} type="tel" autoComplete="tel" inputMode="tel" required aria-invalid={!!err.phone} aria-describedby={err.phone ? "phone-err" : undefined} className={field} />
        {err.phone && <p id="phone-err" className="mt-1.5 text-sm text-danger">{err.phone}</p>}
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-semibold">
          E-mail <span className="font-normal text-subtle">(facultatif)</span>
        </label>
        <input id="email" name="email" defaultValue={v?.email} type="email" autoComplete="email" aria-invalid={!!err.email} aria-describedby={err.email ? "email-err" : undefined} className={field} />
        {err.email && <p id="email-err" className="mt-1.5 text-sm text-danger">{err.email}</p>}
      </div>
      <div>
        <label htmlFor="city" className="text-sm font-semibold">
          Ville <span className="font-normal text-subtle">(facultatif)</span>
        </label>
        <input id="city" name="city" autoComplete="address-level2" defaultValue={v?.city ?? defaultCity} className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="type" className="text-sm font-semibold">
          Type de travaux
        </label>
        <select id="type" name="type" defaultValue={v?.type ?? defaultType ?? ""} className={`${field} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 16 16%22><path d=%22M4 6l4 4 4-4%22 fill=%22none%22 stroke=%22%230e1013%22 stroke-width=%221.6%22/></svg>')] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10`}>
          <option value="" disabled>
            Choisir…
          </option>
          {TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="text-sm font-semibold">
          Votre besoin <span className="font-normal text-subtle">(facultatif)</span>
        </label>
        <textarea id="message" name="message" defaultValue={v?.message} rows={5} placeholder="Ex. : maison de 1985, tableau à fusibles, on voudrait aussi une borne pour la voiture…" className={field} />
      </div>

      {/* Champ piège : masqué aux humains */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Ne pas remplir</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-sm leading-relaxed text-muted">
          <input type="checkbox" name="consent" defaultChecked={state.status === "error" && !err.consent} className="mt-1 size-4 shrink-0 accent-ink" aria-invalid={!!err.consent} />
          <span>
            J&apos;accepte qu&apos;E-CONNEX utilise ces informations uniquement pour me recontacter au sujet de ma demande. Elles ne sont ni revendues ni utilisées à des fins publicitaires.{" "}
            <Link href="/mentions-legales/#confidentialite" className="link-underline text-ink">
              En savoir plus
            </Link>
          </span>
        </label>
        {err.consent && <p className="mt-1.5 text-sm text-danger">{err.consent}</p>}
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" disabled={pending} className="btn-ink disabled:opacity-60">
          {pending ? "Envoi en cours…" : "Envoyer ma demande"}
        </button>
        {state.status === "error" && state.message && (
          <p role="alert" className="text-sm font-medium text-danger">
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
