import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { COMPANY } from "@/data/company";
import { FOOTER_COLUMNS, LEGAL_LINKS } from "@/data/navigation";
import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="bg-navy-gradient text-white">
      <Container className="py-20">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/logo/olumerium_logo_transparent.png"
                alt="Olumerium Finance"
                width={48}
                height={48}
                className="h-11 w-11 object-contain"
              />
              <span className="font-display text-xl font-semibold tracking-wide">
                OLUMERIUM <span className="text-gold">FINANCE</span>
              </span>
            </Link>
            <p className="mt-6 max-w-xs font-display text-lg italic leading-snug text-gold-light">
              {COMPANY.taglineLines[0]}
              <br />
              {COMPANY.taglineLines[1]}
            </p>

            <a
              href={COMPANY.groupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 font-label text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80 transition-colors hover:text-gold"
            >
              Découvrir Olumerium Group
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <div className="mt-8 space-y-1.5 font-body text-sm leading-relaxed text-white/60">
              <p>{COMPANY.address.district}</p>
              <p>{COMPANY.address.street}</p>
              <p>
                {COMPANY.address.city} — {COMPANY.address.country}
              </p>
              <p className="pt-3">
                {COMPANY.phones.map((phone, i) => (
                  <span key={phone}>
                    <a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-gold">
                      {phone}
                    </a>
                    {i < COMPANY.phones.length - 1 && <br />}
                  </span>
                ))}
              </p>
              <p>
                <a href={`mailto:${COMPANY.email}`} className="hover:text-gold">
                  {COMPANY.email}
                </a>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="font-label text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                  {col.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="font-body text-sm text-white/65 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 OLUMERIUM FINANCE. Tous droits réservés.</p>
          <p>Prospectus / édition de référence : {COMPANY.prospectusEdition}</p>
        </div>

        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/50">
          {LEGAL_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-gold">
              {link.label}
            </Link>
          ))}
        </div>
      </Container>
    </footer>
  );
}
