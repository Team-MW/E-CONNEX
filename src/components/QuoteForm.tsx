"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { sendQuoteRequest, type QuoteState } from "@/app/actions";
import { WORK_TYPES } from "@/lib/work-types";
import { SITE } from "@/lib/site";

const initial: QuoteState = { status: "idle" };

const field =
  "mt-2 block w-full border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-subtle focus:border-ink focus:outline-none aria-[invalid=true]:border-danger";

export function QuoteForm({ defaultType, defaultCity }: { defaultType?: string; defaultCity?: string }) {
  const [state, action, pending] = useActionState(sendQuoteRequest, initial);
  const v = state.values;
  const [type, setType] = useState(v?.type ?? defaultType ?? "");

  if (state.status === "success") {
    return (
      <div role="status" className="border-l-[3px] border-ok bg-white py-2 pl-6">
        <p className="t-h3">Demande reçue</p>
        <p className="t-body mt-3">
          Je vous rappelle aux heures d&apos;ouverture. Si c&apos;est urgent, appelez le{" "}
          <a href={SITE.phoneHref} className="link-underline whitespace-nowrap font-semibold text-ink">
            {SITE.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  const err = state.errors ?? {};

  return (
    <form action={action} noValidate className="grid gap-6 sm:grid-cols-2">
      <fieldset className="sm:col-span-2">
        <legend className="text-sm font-semibold">Votre besoin</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {WORK_TYPES.map((t) => (
            <label
              key={t}
              className="cursor-pointer border border-line bg-white px-3.5 py-2 text-[0.95rem] transition-colors hover:border-ink has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink"
            >
              <input type="radio" name="type" value={t} checked={type === t} onChange={() => setType(t)} className="sr-only" />
              {t}
            </label>
          ))}
        </div>
        {type === WORK_TYPES[0] && (
          <p className="mt-3 text-[0.95rem] font-semibold">
            Plus rapide par téléphone :{" "}
            <a href={SITE.phoneHref} className="link-underline whitespace-nowrap">
              {SITE.phone}
            </a>
            .
          </p>
        )}
      </fieldset>

      <div className="sm:col-span-2">
        <label htmlFor="city" className="text-sm font-semibold">
          Commune <span className="font-normal text-subtle">(facultatif)</span>
        </label>
        <input id="city" name="city" autoComplete="address-level2" defaultValue={v?.city ?? defaultCity} className={`${field} sm:max-w-sm`} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="text-sm font-semibold">
          Ce qu&apos;il y a à faire <span className="font-normal text-subtle">(facultatif)</span>
        </label>
        <textarea
          id="message"
          name="message"
          defaultValue={v?.message}
          rows={5}
          placeholder="Ex. : maison de 1985, tableau à fusibles, on voudrait aussi une borne pour la voiture…"
          className={field}
        />
      </div>
      <div>
        <label htmlFor="name" className="text-sm font-semibold">
          Nom <span className="text-danger">*</span>
        </label>
        <input
          id="name"
          name="name"
          defaultValue={v?.name}
          autoComplete="name"
          required
          aria-invalid={!!err.name}
          aria-describedby={err.name ? "name-err" : undefined}
          className={field}
        />
        {err.name && (
          <p id="name-err" className="mt-1.5 text-sm text-danger">
            {err.name}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="phone" className="text-sm font-semibold">
          Téléphone <span className="text-danger">*</span>
        </label>
        <input
          id="phone"
          name="phone"
          defaultValue={v?.phone}
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          required
          aria-invalid={!!err.phone}
          aria-describedby={err.phone ? "phone-err" : undefined}
          className={field}
        />
        {err.phone && (
          <p id="phone-err" className="mt-1.5 text-sm text-danger">
            {err.phone}
          </p>
        )}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="email" className="text-sm font-semibold">
          E-mail <span className="font-normal text-subtle">(facultatif)</span>
        </label>
        <input
          id="email"
          name="email"
          defaultValue={v?.email}
          type="email"
          autoComplete="email"
          aria-invalid={!!err.email}
          aria-describedby={err.email ? "email-err" : undefined}
          className={`${field} sm:max-w-md`}
        />
        {err.email && (
          <p id="email-err" className="mt-1.5 text-sm text-danger">
            {err.email}
          </p>
        )}
      </div>

      {/* Champ piège : masqué aux humains */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Ne pas remplir</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <button type="submit" disabled={pending} className="btn-signal w-full disabled:opacity-60 sm:w-auto">
            {pending ? "Envoi en cours…" : "Envoyer ma demande"}
          </button>
          {state.status === "error" && state.message && (
            <p role="alert" className="text-sm font-medium text-danger">
              {state.message}
            </p>
          )}
        </div>
        <p className="mt-4 max-w-xl text-[0.85rem] leading-relaxed text-muted">
          Vos coordonnées servent uniquement à vous recontacter au sujet de votre demande. Voir la{" "}
          <Link href="/mentions-legales/#confidentialite" className="link-underline">
            politique de confidentialité
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
