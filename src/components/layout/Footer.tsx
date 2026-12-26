import Image from "next/image";
import Link from "next/link";
import { container } from "@/components/ui/styles";
import { getContent } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import { homePath, otherLang, sectionHref, type Lang } from "@/lib/i18n";
import { filled, phoneDisplay, phoneLink, whatsappLink } from "@/lib/site-config";

export function Footer({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const siteConfig = getContent(lang);
  const target = otherLang(lang);
  const email = filled(siteConfig.contact.email);
  const city = filled(siteConfig.contact.city);
  const whatsapp = whatsappLink();
  const phone = phoneDisplay();
  const call = phoneLink();
  const hasContact = Boolean(email || city || whatsapp);

  return (
    <footer className="relative bg-marine text-white/70">
      <div aria-hidden="true" className="light-line absolute inset-x-0 top-0 opacity-40" />
      <div className={`${container} grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]`} data-stagger>
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white p-1.5">
              <Image src="/images/logo-nour-web-symbole.png" alt="" width={866} height={486} className="h-auto w-full" />
            </span>
            <p dir="ltr" className="font-display text-xl font-bold text-white">
              Nour <span className="text-electrique-clair">Web</span>
            </p>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            {t.footer.description(siteConfig.tagline)}
          </p>
          <Link
            href={sectionHref(lang, "devis")}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-electrique px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1d4fd8]"
          >
            {t.footer.cta} {t.arrow}
          </Link>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">{t.footer.contact}</p>
          {hasContact ? (
            <ul className="mt-3 space-y-2 text-sm">
              {email && (
                <li>
                  <a href={`mailto:${email}`} dir="ltr" className="hover:text-white">{email}</a>
                </li>
              )}
              {phone && call && (
                <li>
                  {/* dir="ltr" : sans lui, la page en arabe inverserait les groupes de chiffres */}
                  <a href={call} dir="ltr" className="hover:text-white">
                    {phone}
                  </a>
                </li>
              )}
              {whatsapp && (
                <li>
                  <a href={whatsapp} className="hover:text-white">
                    WhatsApp {t.arrow}
                  </a>
                </li>
              )}
              {city && <li>{t.footer.city(city)}</li>}
              <li>{siteConfig.contact.zone}</li>
            </ul>
          ) : (
            <ul className="mt-3 space-y-2 text-sm">
              <li>{t.footer.viaForm}</li>
              <li>{siteConfig.contact.zone}</li>
            </ul>
          )}
        </div>

        <div>
          <p className="text-sm font-semibold text-white">{t.footer.navigation}</p>
          <ul className="mt-3 space-y-2 text-sm">
            {t.footer.links.map((link) => (
              <li key={link.id}>
                <Link href={sectionHref(lang, link.id)} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/mentions-legales" className="hover:text-white">
                {t.footer.legal}
              </Link>
            </li>
            <li>
              <Link href={homePath(target)} hrefLang={target} lang={target} className="font-semibold text-white hover:text-electrique-clair">
                {t.languageSwitch.label}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className={`${container} py-5 text-xs`}>
          © {new Date().getFullYear()} {siteConfig.name}. {t.footer.demosNote}
        </p>
      </div>
    </footer>
  );
}
