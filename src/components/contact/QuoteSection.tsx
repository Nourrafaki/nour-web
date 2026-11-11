import { Draft } from "@/components/ui/Draft";
import { container } from "@/components/ui/styles";
import { responseTimeText, whatsappLink } from "@/lib/site-config";
import { QuoteForm } from "./QuoteForm";

const nextSteps = [
  { title: "Nous lisons votre demande", text: "Votre activité, votre besoin et la formule qui vous intéresse." },
  { title: "Nous revenons vers vous", text: "Par e-mail ou WhatsApp, selon le contact que vous avez laissé." },
  { title: "Vous recevez un devis écrit", text: "Avec le contenu prévu, le prix et le délai. Vous décidez ensuite." },
];

export function QuoteSection() {
  const whatsapp = whatsappLink("Bonjour Nour Web, je souhaite parler de mon projet de site.");
  const responseTime = responseTimeText();

  return (
    <section id="devis" className="halo relative overflow-hidden bg-marine py-20 text-white sm:py-28">
      <div aria-hidden="true" className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_top,black,transparent_80%)]" />
      <div aria-hidden="true" className="light-line absolute inset-x-0 top-0" />
      <div className={`${container} relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16`}>
        <div>
          <p className="eyebrow-bar text-sm font-semibold uppercase tracking-[0.14em] text-electrique-clair">Demande de devis</p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-[2.6rem]">
            Parlons de votre projet.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/75">
            Quelques lignes suffisent. Voici ce qui se passe après l&apos;envoi :
          </p>

          <ol className="relative mt-8 space-y-6">
            <span aria-hidden="true" className="absolute bottom-4 left-[1.05rem] top-4 w-px bg-linear-to-b from-electrique to-transparent" />
            {nextSteps.map((step, index) => (
              <li key={step.title} className="relative flex gap-4">
                <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-electrique font-display font-bold text-white shadow-lg shadow-electrique/40">
                  {index + 1}
                </span>
                <div>
                  <p className="font-semibold">{step.title}</p>
                  <p className="mt-0.5 text-[15px] text-white/65">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          {responseTime ? (
            <p className="mt-8 text-sm text-white/70">{responseTime}</p>
          ) : (
            <Draft className="mt-8 border-white/30 bg-white/5 text-white/80">Délai de réponse (contact.responseDelay).</Draft>
          )}

          {whatsapp ? (
            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex-1">
                <p className="font-semibold">Vous préférez écrire directement ?</p>
                <p className="mt-0.5 text-sm text-white/65">Envoyez-nous un message sur WhatsApp.</p>
              </div>
              <a href={whatsapp} data-cta="whatsapp" className="shrink-0 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-marine hover:bg-casse">
                WhatsApp →
              </a>
            </div>
          ) : (
            <Draft className="mt-4 border-white/30 bg-white/5 text-white/80">
              Numéro WhatsApp (contact.whatsapp) : le bloc WhatsApp apparaîtra automatiquement.
            </Draft>
          )}
        </div>

        <QuoteForm />
      </div>
    </section>
  );
}
