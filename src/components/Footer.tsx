import Image from "next/image";
import Link from "next/link";
import { PhoneLinks } from "@/components/PhoneLinks";
import { WhatsAppLinks } from "@/components/WhatsAppLinks";
import { company, navLinks } from "@/data/company";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#070707]">
      <div className="gold-line absolute inset-x-0 top-0" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_1fr_1fr] md:px-8">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src={company.logo}
              alt={company.name}
              width={48}
              height={48}
              className="h-12 w-12 rounded-full object-contain"
            />
            <div>
              <p className="font-display text-2xl tracking-[0.25em] text-gold-soft">ERKAM</p>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-steel">
                {company.tagline}
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
            {company.aboutShort}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-gold">Menü</p>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-foreground/80 transition hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-gold">İletişim</p>
          <ul className="mt-4 space-y-3 text-sm text-foreground/80">
            <li>
              <PhoneLinks linkClassName="transition hover:text-gold" />
            </li>
            <li>
              <WhatsAppLinks
                className="space-y-2"
                linkClassName="inline-flex items-center gap-2 transition hover:text-[#3de07a]"
              />
            </li>
            <li>
              <a href={company.emailHref} className="transition hover:text-gold">
                {company.email}
              </a>
            </li>
            <li className="text-muted">
              {company.owner}
              <span className="block text-xs text-steel">{company.ownerTitle}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-steel md:px-8">
        <p>
          © {new Date().getFullYear()} {company.legalName}. Tüm hakları saklıdır.
        </p>
        <p className="mt-2">
          <Link href="/cerez-politikasi" className="transition hover:text-gold">
            Çerez Politikası
          </Link>
        </p>
      </div>
    </footer>
  );
}
