"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { OFFER_EVENT } from "@/components/pricing/Pricing";
import { buttonPrimary } from "@/components/ui/styles";
import { OFFER_CHOICES, contactKind, validateQuote, type QuoteErrors, type QuoteRequest } from "@/lib/quote";
import { responseTimeText, whatsappLink } from "@/lib/site-config";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success"; nom: string; contact: string }
  | { kind: "error"; reason: "not_configured" | "network" };

const empty: QuoteRequest = { nom: "", contact: "", formule: "", projet: "" };

const fieldOrder: (keyof QuoteRequest)[] = ["nom", "contact", "formule", "projet"];

const inputClass =
  "mt-1.5 block w-full rounded-xl border bg-white px-4 py-3 text-base text-marine placeholder:text-slate-400 transition-colors focus:border-electrique focus:outline-2 focus:outline-offset-1 focus:outline-electrique/30";

export function QuoteForm() {
  const [values, setValues] = useState<QuoteRequest>(empty);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const whatsapp = whatsappLink("Bonjour Nour Web, je souhaite parler de mon projet de site.");
  const responseTime = responseTimeText();

  // Présélection de la formule depuis les cartes d'offres ou le guide.
  useEffect(() => {
    function onOffer(event: Event) {
      const id = (event as CustomEvent<string>).detail;
      setValues((current) => ({ ...current, formule: id }));
      setErrors((current) => ({ ...current, formule: undefined }));
    }
    window.addEventListener(OFFER_EVENT, onOffer);
    return () => window.removeEventListener(OFFER_EVENT, onOffer);
  }, []);

  useEffect(() => {
    if (status.kind === "success" || status.kind === "error") statusRef.current?.focus();
  }, [status]);

  function update(field: keyof QuoteRequest, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateQuote(values);
    setErrors(found);

    const firstError = fieldOrder.find((field) => found[field]);
    if (firstError) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus();
      return;
    }

    setStatus({ kind: "sending" });
    const honeypot = new FormData(event.currentTarget).get("site");

    try {
      const response = await fetch("/api/devis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, site: honeypot ?? "" }),
      });
      if (response.ok) {
        setStatus({ kind: "success", nom: values.nom.trim(), contact: values.contact.trim() });
        setValues(empty);
        return;
      }
      const result = await response.json().catch(() => ({}));
      setStatus({ kind: "error", reason: result.error === "not_configured" ? "not_configured" : "network" });
    } catch {
      setStatus({ kind: "error", reason: "network" });
    }
  }

  if (status.kind === "success") {
    const byPhone = contactKind(status.contact) === "phone";
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-3xl bg-white p-8 text-marine shadow-2xl shadow-black/30 outline-none sm:p-10">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-electrique text-white shadow-lg shadow-electrique/40">
          <svg width="28" height="28" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <p className="mt-6 font-display text-2xl font-bold">Merci {status.nom}, votre demande est bien envoyée.</p>
        <p className="mt-3 leading-relaxed text-texte-doux">
          Nous vous recontacterons {byPhone ? "au" : "à l'adresse"} <strong className="text-marine">{status.contact}</strong>.
          {responseTime && ` ${responseTime}`}
        </p>
        <ol className="mt-6 space-y-2 text-[15px] text-texte-doux">
          <li>1. Nous lisons votre demande.</li>
          <li>2. Nous revenons vers vous pour en parler.</li>
          <li>3. Vous recevez un devis écrit.</li>
        </ol>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className="mt-6 font-semibold text-electrique hover:underline">
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  const describedBy = (field: keyof QuoteRequest, hint?: string) =>
    [errors[field] ? `erreur-${field}` : null, hint].filter(Boolean).join(" ") || undefined;
  const borderFor = (field: keyof QuoteRequest) => (errors[field] ? "border-red-600" : "border-gris");

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="relative rounded-3xl bg-white p-6 text-marine shadow-2xl shadow-black/30 sm:p-9"
      aria-label="Demande de devis"
    >
      <p className="font-display text-xl font-bold">Votre demande de devis</p>
      <p className="mt-1 text-sm text-texte-doux">4 champs, moins d&apos;une minute. Tous sont obligatoires.</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nom" className="text-sm font-semibold">Votre nom</label>
          <input
            id="nom" name="nom" type="text" autoComplete="name"
            value={values.nom} onChange={(e) => update("nom", e.target.value)}
            aria-invalid={Boolean(errors.nom)} aria-describedby={describedBy("nom")}
            className={`${inputClass} ${borderFor("nom")}`}
          />
          <FieldError field="nom" errors={errors} />
        </div>
        <div>
          <label htmlFor="contact" className="text-sm font-semibold">E-mail ou WhatsApp</label>
          <input
            id="contact" name="contact" type="text" autoComplete="email"
            placeholder="vous@exemple.ma ou 06…"
            value={values.contact} onChange={(e) => update("contact", e.target.value)}
            aria-invalid={Boolean(errors.contact)} aria-describedby={describedBy("contact", "aide-contact")}
            className={`${inputClass} ${borderFor("contact")}`}
          />
          <p id="aide-contact" className="mt-1.5 text-xs text-texte-doux">Le moyen par lequel vous préférez être recontacté.</p>
          <FieldError field="contact" errors={errors} />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="formule" className="text-sm font-semibold">Formule qui vous intéresse</label>
        <select
          id="formule" name="formule"
          value={values.formule} onChange={(e) => update("formule", e.target.value)}
          aria-invalid={Boolean(errors.formule)} aria-describedby={describedBy("formule")}
          className={`${inputClass} ${borderFor("formule")}`}
        >
          <option value="" disabled>Choisir une formule…</option>
          {OFFER_CHOICES.map((choice) => (
            <option key={choice.value} value={choice.value}>{choice.label}</option>
          ))}
        </select>
        <FieldError field="formule" errors={errors} />
      </div>

      <div className="mt-5">
        <label htmlFor="projet" className="text-sm font-semibold">Votre activité et votre besoin</label>
        <textarea
          id="projet" name="projet" rows={4}
          placeholder="Ex. : café en centre-ville, je veux montrer mon menu et mes horaires et recevoir des appels."
          value={values.projet} onChange={(e) => update("projet", e.target.value)}
          aria-invalid={Boolean(errors.projet)} aria-describedby={describedBy("projet")}
          className={`${inputClass} ${borderFor("projet")} resize-y`}
        />
        <FieldError field="projet" errors={errors} />
      </div>

      {/* Champ piège anti-robots, invisible pour les visiteurs */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="site">Ne pas remplir</label>
        <input id="site" name="site" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status.kind === "error" && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-800 outline-none"
        >
          {status.reason === "not_configured"
            ? "L'envoi par formulaire n'est pas encore activé."
            : "L'envoi n'a pas fonctionné. Vérifiez votre connexion et réessayez dans un instant."}
          {whatsapp && (
            <>
              {" "}Vous pouvez aussi{" "}
              <a href={whatsapp} className="font-semibold underline">nous écrire sur WhatsApp</a>.
            </>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={status.kind === "sending"}
        data-cta="formulaire-envoyer"
        className={`${buttonPrimary} mt-7 w-full py-4 disabled:cursor-wait disabled:opacity-70`}
      >
        {status.kind === "sending" ? "Envoi en cours…" : "Envoyer ma demande"}
      </button>
      <p className="mt-3 text-center text-xs leading-relaxed text-texte-doux">
        Vos informations servent uniquement à répondre à votre demande.{" "}
        <Link href="/mentions-legales#donnees" className="underline hover:text-electrique">En savoir plus</Link>.
      </p>
    </form>
  );
}

function FieldError({ field, errors }: { field: keyof QuoteRequest; errors: QuoteErrors }) {
  if (!errors[field]) return null;
  return (
    <p id={`erreur-${field}`} className="mt-1.5 text-sm text-red-700">
      {errors[field]}
    </p>
  );
}
