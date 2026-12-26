"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ACTIVITY_EVENT } from "@/components/home/Audiences";
import { OFFER_EVENT } from "@/components/pricing/Pricing";
import { buttonPrimary } from "@/components/ui/styles";
import { getContent, responseTimeText } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import type { Lang } from "@/lib/i18n";
import {
  activityChoices,
  contactKind,
  emptyQuote,
  goalChoices,
  quoteMessage,
  validateQuote,
  type QuoteErrors,
  type QuoteField,
  type QuoteRequest,
} from "@/lib/quote";
import { whatsappLink } from "@/lib/site-config";

type Status = { kind: "idle" } | { kind: "success"; nom: string; link: string } | { kind: "error" };

/** Champs vérifiés à chacune des quatre étapes du parcours. */
const stepFields: QuoteField[][] = [["formule"], ["activite", "projet"], ["nom", "contact"], []];

const inputClass =
  "mt-1.5 block w-full rounded-xl border bg-white px-4 py-3 text-base text-marine placeholder:text-slate-400 transition-colors focus:border-electrique focus:outline-2 focus:outline-offset-1 focus:outline-electrique/30";

export function QuoteForm({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const f = t.form;
  const steps = f.steps.map((step, index) => ({ ...step, fields: stepFields[index] }));
  const formulaOptions = [
    ...getContent(lang).offers.map((offer) => ({
      value: offer.id as string,
      name: offer.name,
      price: offer.price,
      detail: offer.delay ? f.delay(offer.delay) : offer.level,
    })),
    { value: "indecis", name: f.dontKnow, price: "", detail: f.dontKnowDetail },
  ];
  const [values, setValues] = useState<QuoteRequest>(emptyQuote);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const movedByUser = useRef(false);
  const responseTime = responseTimeText(lang);

  // Formule choisie depuis les cartes d'offres ou le guide : on passe directement à l'étape « Projet ».
  useEffect(() => {
    function onOffer(event: Event) {
      const id = (event as CustomEvent<string>).detail;
      setValues((current) => ({ ...current, formule: id }));
      setErrors((current) => ({ ...current, formule: undefined }));
      setStep((current) => (current === 0 ? 1 : current));
    }
    window.addEventListener(OFFER_EVENT, onOffer);
    return () => window.removeEventListener(OFFER_EVENT, onOffer);
  }, []);

  // Activité choisie depuis la section « Pour qui » : elle est cochée d'avance à l'étape « Projet ».
  useEffect(() => {
    function onActivity(event: Event) {
      const label = (event as CustomEvent<string>).detail;
      setValues((current) => ({ ...current, activite: label }));
      setErrors((current) => ({ ...current, activite: undefined }));
    }
    window.addEventListener(ACTIVITY_EVENT, onActivity);
    return () => window.removeEventListener(ACTIVITY_EVENT, onActivity);
  }, []);

  // À chaque changement d'étape demandé par le visiteur, le titre de l'étape reçoit le focus.
  useEffect(() => {
    if (!movedByUser.current) return;
    movedByUser.current = false;
    headingRef.current?.focus({ preventScroll: true });
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [step]);

  useEffect(() => {
    if (status.kind !== "idle") statusRef.current?.focus();
  }, [status]);

  function update<K extends QuoteField>(field: K, value: QuoteRequest[K]) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function toggleGoal(goal: string) {
    const goals = values.objectifs.includes(goal)
      ? values.objectifs.filter((item) => item !== goal)
      : [...values.objectifs, goal];
    update("objectifs", goals);
    if (goals.length > 0) setErrors((current) => ({ ...current, projet: undefined }));
  }

  /** Vérifie les champs de l'étape ; renvoie true s'ils sont valides. */
  function checkStep(index: number) {
    const all = validateQuote(values, lang);
    const found: QuoteErrors = {};
    for (const field of steps[index].fields) if (all[field]) found[field] = all[field];
    setErrors((current) => ({ ...current, ...found }));
    const first = steps[index].fields.find((field) => found[field]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return false;
    }
    return true;
  }

  function goTo(index: number) {
    movedByUser.current = true;
    setStep(index);
  }

  function next() {
    if (checkStep(step)) goTo(step + 1);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < steps.length - 1) {
      next();
      return;
    }
    // Dernière vérification de toutes les étapes.
    for (let index = 0; index < steps.length - 1; index++) {
      if (!checkStep(index)) {
        goTo(index);
        return;
      }
    }
    // Champ piège rempli : robot probable, on n'ouvre rien.
    if (new FormData(event.currentTarget).get("site")) return;

    const link = whatsappLink(quoteMessage(values, lang));
    if (!link) {
      setStatus({ kind: "error" });
      return;
    }
    window.open(link, "_blank", "noopener,noreferrer");
    setStatus({ kind: "success", nom: values.nom.trim(), link });
    setValues(emptyQuote);
    setStep(0);
  }

  if (status.kind === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-3xl bg-white p-8 text-marine shadow-2xl shadow-black/30 outline-none sm:p-10">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-electrique text-white shadow-lg shadow-electrique/40">
          <svg width="28" height="28" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <p className="mt-6 font-display text-2xl font-bold">{f.thanks(status.nom)}</p>
        <p className="mt-3 leading-relaxed text-texte-doux">
          {f.successOpened} <strong className="text-marine">{f.successPress}</strong> {f.successInWhatsapp}
          {responseTime && ` ${responseTime}`}
        </p>
        <a href={status.link} target="_blank" rel="noopener noreferrer" className={`${buttonPrimary} mt-6 w-full py-3.5`}>
          {f.notOpened}
        </a>
        <ol className="mt-6 space-y-2 text-[15px] text-texte-doux">
          {f.successSteps.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className="mt-6 font-semibold text-electrique hover:underline">
          {f.another}
        </button>
      </div>
    );
  }

  const isLast = step === steps.length - 1;
  const kind = contactKind(values.contact);

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-label={f.label}
      className="relative scroll-mt-28 overflow-hidden rounded-3xl bg-white text-marine shadow-2xl shadow-black/30"
    >
      {/* Progression */}
      <div className="border-b border-gris bg-casse px-6 pb-5 pt-6 sm:px-9">
        <div className="flex items-center justify-between text-sm">
          <p className="font-semibold text-electrique">
            {f.stepOf(step + 1, steps.length)}
          </p>
          <p className="text-texte-doux">{f.duration}</p>
        </div>
        <ol className="mt-3 grid grid-cols-4 gap-2">
          {steps.map((item, index) => {
            const done = index < step;
            const current = index === step;
            return (
              <li key={item.short}>
                <button
                  type="button"
                  disabled={!done}
                  onClick={() => goTo(index)}
                  aria-current={current ? "step" : undefined}
                  className="group block w-full text-start disabled:cursor-default"
                >
                  <span className="block h-1.5 overflow-hidden rounded-full bg-gris">
                    <span
                      className={`block h-full rounded-full bg-electrique transition-[width] duration-500 ${
                        done || current ? "w-full" : "w-0"
                      } ${current ? "opacity-60" : ""}`}
                    />
                  </span>
                  <span
                    className={`mt-2 block text-xs font-semibold ${
                      current ? "text-marine" : done ? "text-electrique group-hover:underline" : "text-texte-doux"
                    }`}
                  >
                    {done && <span aria-hidden="true">✓ </span>}
                    {item.short}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="p-6 sm:p-9">
        <h3 ref={headingRef} tabIndex={-1} className="font-display text-xl font-bold outline-none sm:text-2xl">
          {steps[step].title}
        </h3>

        {/* Étape 1 : formule */}
        {step === 0 && (
          <fieldset className="mt-5">
            <legend className="sr-only">{f.formulaLegend}</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {formulaOptions.map((option, index) => {
                const checked = values.formule === option.value;
                return (
                  <label
                    key={option.value}
                    className={`relative flex cursor-pointer flex-col rounded-2xl border-2 p-4 transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-electrique ${
                      checked
                        ? "border-electrique bg-electrique/5 shadow-lg shadow-electrique/15"
                        : "border-gris hover:border-electrique/40 hover:bg-casse"
                    }`}
                  >
                    <input
                      type="radio"
                      name="formule"
                      value={option.value}
                      checked={checked}
                      onChange={() => update("formule", option.value)}
                      data-field={index === 0 ? "formule" : undefined}
                      aria-describedby={errors.formule ? "erreur-formule" : undefined}
                      className="sr-only"
                    />
                    <span className="flex items-start justify-between gap-3">
                      <span className="font-semibold">{option.name}</span>
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
                          checked ? "border-electrique bg-electrique" : "border-gris"
                        }`}
                      >
                        {checked && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                      </span>
                    </span>
                    {option.price && <span className="mt-1 font-display text-2xl font-bold text-electrique">{option.price}</span>}
                    <span className="mt-1 text-sm text-texte-doux">{option.detail}</span>
                  </label>
                );
              })}
            </div>
            <FieldError field="formule" errors={errors} />
          </fieldset>
        )}

        {/* Étape 2 : projet */}
        {step === 1 && (
          <div className="mt-5 space-y-6">
            <fieldset>
              <legend className="text-sm font-semibold">{f.activityLegend}</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {activityChoices(lang).map((activity, index) => (
                  <Chip
                    key={activity}
                    type="radio"
                    name="activite"
                    checked={values.activite === activity}
                    onChange={() => update("activite", activity)}
                    dataField={index === 0 ? "activite" : undefined}
                  >
                    {activity}
                  </Chip>
                ))}
              </div>
              <FieldError field="activite" errors={errors} />
            </fieldset>

            <fieldset>
              <legend className="text-sm font-semibold">
                {f.goalsLegend} <span className="font-normal text-texte-doux">{f.multiple}</span>
              </legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {goalChoices(lang).map((goal) => (
                  <Chip key={goal} type="checkbox" name="objectifs" checked={values.objectifs.includes(goal)} onChange={() => toggleGoal(goal)}>
                    {goal}
                  </Chip>
                ))}
              </div>
            </fieldset>

            <div>
              <div className="flex items-baseline justify-between gap-3">
                <label htmlFor="projet" className="text-sm font-semibold">
                  {f.projectLabel}{" "}
                  <span className="font-normal text-texte-doux">{values.objectifs.length > 0 ? f.optional : ""}</span>
                </label>
                <span dir="ltr" className="text-xs tabular-nums text-texte-doux">{values.projet.length} / 3 000</span>
              </div>
              <textarea
                id="projet"
                name="projet"
                data-field="projet"
                rows={4}
                maxLength={3000}
                dir="auto"
                placeholder={f.projectPlaceholder}
                value={values.projet}
                onChange={(event) => update("projet", event.target.value)}
                aria-invalid={Boolean(errors.projet)}
                aria-describedby={errors.projet ? "erreur-projet" : undefined}
                className={`${inputClass} ${errors.projet ? "border-red-600" : "border-gris"} resize-y`}
              />
              <FieldError field="projet" errors={errors} />
            </div>
          </div>
        )}

        {/* Étape 3 : coordonnées */}
        {step === 2 && (
          <div className="mt-5 space-y-5">
            <div>
              <label htmlFor="nom" className="text-sm font-semibold">{f.nameLabel}</label>
              <input
                id="nom"
                name="nom"
                data-field="nom"
                type="text"
                autoComplete="name"
                dir="auto"
                value={values.nom}
                onChange={(event) => update("nom", event.target.value)}
                aria-invalid={Boolean(errors.nom)}
                aria-describedby={errors.nom ? "erreur-nom" : undefined}
                className={`${inputClass} ${errors.nom ? "border-red-600" : "border-gris"}`}
              />
              <FieldError field="nom" errors={errors} />
            </div>
            <div>
              <label htmlFor="contact" className="text-sm font-semibold">{f.contactLabel}</label>
              <div className="relative">
                <input
                  id="contact"
                  name="contact"
                  data-field="contact"
                  type="text"
                  autoComplete="email"
                  inputMode={kind === "phone" ? "tel" : "text"}
                  dir="auto"
                  placeholder={f.contactPlaceholder}
                  value={values.contact}
                  onChange={(event) => update("contact", event.target.value)}
                  aria-invalid={Boolean(errors.contact)}
                  aria-describedby={["aide-contact", errors.contact ? "erreur-contact" : ""].join(" ").trim()}
                  className={`${inputClass} pe-36 ${errors.contact ? "border-red-600" : kind ? "border-electrique/60" : "border-gris"}`}
                />
                {kind && (
                  <span className="pointer-events-none absolute end-3 top-1/2 mt-[3px] -translate-y-1/2 rounded-full bg-electrique/10 px-2.5 py-1 text-xs font-semibold text-electrique">
                    ✓ {kind === "email" ? f.validEmail : f.validPhone}
                  </span>
                )}
              </div>
              <p id="aide-contact" className="mt-1.5 text-xs text-texte-doux">{f.contactHelp}</p>
              <FieldError field="contact" errors={errors} />
            </div>
          </div>
        )}

        {/* Étape 4 : vérification */}
        {step === 3 && (
          <div className="mt-5">
            <p className="text-sm text-texte-doux">{f.previewIntro}</p>
            <div className="mt-3 rounded-2xl bg-[#e9eef6] p-4">
              <div dir="auto" className="ms-auto max-w-[92%] whitespace-pre-line rounded-2xl rounded-se-sm bg-white p-4 text-[15px] leading-relaxed text-marine shadow-sm">
                {quoteMessage(values, lang)}
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {steps.slice(0, -1).map((item, index) => (
                <button key={item.short} type="button" onClick={() => goTo(index)} className="font-semibold text-electrique hover:underline">
                  {f.edit(item.short)}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Champ piège anti-robots, invisible pour les visiteurs */}
        <div aria-hidden="true" className="absolute -start-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="site">{f.honeypot}</label>
          <input id="site" name="site" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        {status.kind === "error" && (
          <div
            ref={statusRef}
            tabIndex={-1}
            role="alert"
            className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-800 outline-none"
          >
            {f.notEnabled}
          </div>
        )}

        {/* Navigation */}
        <div className="mt-8 flex items-center gap-3">
          {step > 0 && (
            <button
              type="button"
              onClick={() => goTo(step - 1)}
              className="rounded-full border border-gris px-5 py-3.5 font-semibold text-marine transition hover:border-marine/30 hover:bg-casse"
            >
              {t.backArrow} {f.back}
            </button>
          )}
          <button type="submit" data-cta={isLast ? "formulaire-envoyer" : undefined} className={`${buttonPrimary} flex-1 py-3.5`}>
            {isLast ? (
              <>
                <WhatsAppIcon />
                {f.send}
              </>
            ) : (
              <>
                {f.next} {t.arrow}
              </>
            )}
          </button>
        </div>

        <p className="mt-4 text-center text-xs leading-relaxed text-texte-doux">
          {f.privacy}{" "}
          <Link href="/mentions-legales#donnees" className="underline hover:text-electrique">
            {f.learnMore}
          </Link>
          .
        </p>
      </div>
    </form>
  );
}

/** Pastille cliquable (choix unique ou multiple). */
function Chip({
  type,
  name,
  checked,
  onChange,
  dataField,
  children,
}: {
  type: "radio" | "checkbox";
  name: string;
  checked: boolean;
  onChange: () => void;
  dataField?: string;
  children: ReactNode;
}) {
  return (
    <label
      className={`cursor-pointer select-none rounded-full border px-4 py-2 text-sm font-medium transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-electrique ${
        checked
          ? "border-electrique bg-electrique text-white shadow-md shadow-electrique/25"
          : "border-gris text-marine hover:border-electrique/40 hover:bg-casse"
      }`}
    >
      <input type={type} name={name} checked={checked} onChange={onChange} data-field={dataField} className="sr-only" />
      {checked && type === "checkbox" && <span aria-hidden="true">✓ </span>}
      {children}
    </label>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2z" />
    </svg>
  );
}

function FieldError({ field, errors }: { field: QuoteField; errors: QuoteErrors }) {
  if (!errors[field]) return null;
  return (
    <p id={`erreur-${field}`} role="alert" className="mt-2 text-sm text-red-700">
      {errors[field]}
    </p>
  );
}
