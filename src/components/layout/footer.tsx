import Link from "next/link";
import {
  ClockIcon,
  EnvelopeSimpleIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsappLogoIcon,
} from "@phosphor-icons/react/ssr";

import { Logo } from "@/components/ui/logo";
import { Container } from "@/components/ui/container";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { zonesLocales } from "@/content/zones";
import { realisationsVisibles } from "@/content/realisations";
import { telUrl, whatsappUrl } from "@/lib/whatsapp";

const lienClasse = "text-subtil transition-colors hover:text-foreground";
const titreClasse = "text-xs font-semibold tracking-wide text-foreground uppercase";
const iconeClasse = "size-[1.1rem] shrink-0 text-foreground";

/**
 * Pied de page — fond blanc, séparé du contenu par un filet.
 * Marque et coordonnées à gauche, colonnes de liens à droite, barre légale
 * en bas. Icônes au trait, en noir : rien ne détourne l'œil des liens.
 */
export function Footer() {
  return (
    <footer className="border-t border-border bg-white text-foreground">
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-12 md:gap-8 lg:py-20">
          {/* Marque et coordonnées */}
          <div className="md:col-span-4">
            <Logo tone="bleu" withDescriptor />
            <p className="mt-5 max-w-xs text-sm text-subtil">
              {site.tagline} Installation, maintenance et dépannage en électricité, en
              climatisation et en plomberie, à Dakar et dans tout le Sénégal.
            </p>

            <ul className="mt-7 space-y-3 text-sm">
              <li>
                <a href={telUrl()} className="inline-flex items-center gap-3 font-medium hover:underline">
                  <PhoneIcon className={iconeClasse} aria-hidden />
                  <span className="tnum">{site.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 font-medium hover:underline"
                >
                  <WhatsappLogoIcon className={iconeClasse} aria-hidden />
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 font-medium hover:underline">
                  <EnvelopeSimpleIcon className={iconeClasse} aria-hidden />
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-subtil">
                <MapPinIcon className={`mt-0.5 ${iconeClasse}`} aria-hidden />
                <span>
                  {site.address.street}, {site.address.city}, {site.address.countryName}
                </span>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-2">
            <h2 className={titreClasse}>Services</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={lienClasse}>
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/professionnels#contrats" className={lienClasse}>
                  Contrats de maintenance
                </Link>
              </li>
            </ul>
          </div>

          {/* Entreprise */}
          <div className="md:col-span-2">
            <h2 className={titreClasse}>Entreprise</h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link href="/professionnels" className={lienClasse}>
                  {site.name} Business
                </Link>
              </li>
              <li>
                <Link href="/particuliers" className={lienClasse}>
                  Particuliers
                </Link>
              </li>
              {realisationsVisibles && (
                <li>
                  <Link href="/realisations" className={lienClasse}>
                    Réalisations
                  </Link>
                </li>
              )}
              <li>
                <Link href="/a-propos" className={lienClasse}>
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/faq" className={lienClasse}>
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className={lienClasse}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Zones et horaires */}
          <div className="md:col-span-4">
            <h2 className={titreClasse}>Zones d&apos;intervention</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {zonesLocales.map((z) => (
                <li key={z.slug}>
                  <Link href={`/${z.slug}`} className={lienClasse}>
                    {z.service} à {z.ville}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-start gap-3 rounded-lg border border-border p-4 text-sm">
              <ClockIcon className={`mt-0.5 ${iconeClasse}`} aria-hidden />
              <div className="text-subtil">
                <p>{site.hours.semaine}</p>
                <p>{site.hours.samedi}</p>
                <p className="mt-1 font-semibold text-foreground">{site.hours.urgence}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bloc de légitimité — élément de conversion, pas mention légale.
            Un prestataire technique qui affiche son NINEA et son RC lève
            la première objection du marché. */}
        <div className="flex flex-col gap-4 border-t border-border py-7 text-sm text-subtil sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            <span>
              © {new Date().getFullYear()} {site.legalName}. Tous droits réservés.
            </span>
            <span className="tnum">NINEA {site.legal.ninea}</span>
            <span className="tnum">RC {site.legal.rc}</span>
          </div>
          <Link href="/mentions-legales" className="transition-colors hover:text-foreground">
            Mentions légales
          </Link>
        </div>
      </Container>
    </footer>
  );
}
