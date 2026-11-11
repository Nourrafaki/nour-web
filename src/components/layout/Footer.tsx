import Image from "next/image";
import Link from "next/link";
import { Draft } from "@/components/ui/Draft";
import { container } from "@/components/ui/styles";
import { filled, siteConfig, whatsappLink } from "@/lib/site-config";

export function Footer() {
  const email = filled(siteConfig.contact.email);
  const city = filled(siteConfig.contact.city);
  const whatsapp = whatsappLink();
  const hasContact = Boolean(email || city || whatsapp);

  return (
    <footer className="relative bg-marine text-white/70">
      <div aria-hidden="true" className="light-line absolute inset-x-0 top-0 opacity-40" />
      <div className={`${container} grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]`}>
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white p-1.5">
              <Image src="/images/logo-nour-web-symbole.png" alt="" width={866} height={486} className="h-auto w-full" />
            </span>
            <p className="font-display text-xl font-bold text-white">
              Nour <span className="text-electrique-clair">Web</span>
            </p>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            {siteConfig.tagline}. Sites web pour restaurants, commerces, prestataires et boutiques au Maroc.
          </p>
          <Link
            href="/#devis"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-electrique px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1d4fd8]"
          >
            Demander un devis →
          </Link>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Contact</p>
          {hasContact ? (
            <ul className="mt-3 space-y-2 text-sm">
              {email && (
                <li>
                  <a href={`mailto:${email}`} className="hover:text-white">{email}</a>
                </li>
              )}
              {whatsapp && (
                <li>
                  <a href={whatsapp} className="hover:text-white">WhatsApp</a>
                </li>
              )}
              {city && <li>{city}, Maroc</li>}
            </ul>
          ) : (
            <p className="mt-3 text-sm">Par le formulaire de demande de devis.</p>
          )}
          <Draft className="mt-3 border-white/30 bg-white/5 text-white/80">E-mail, WhatsApp et ville (contact dans site-config.ts).</Draft>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Navigation</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/#demonstrations" className="hover:text-white">Pour qui</Link></li>
            <li><Link href="/#offres" className="hover:text-white">Offres et tarifs</Link></li>
            <li><Link href="/#methode" className="hover:text-white">Méthode</Link></li>
            <li><Link href="/#questions" className="hover:text-white">Questions fréquentes</Link></li>
            <li><Link href="/mentions-legales" className="hover:text-white">Mentions légales</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className={`${container} py-5 text-xs`}>
          © {new Date().getFullYear()} {siteConfig.name}. Les exemples de sites présentés sont des démonstrations fictives.
        </p>
      </div>
    </footer>
  );
}
