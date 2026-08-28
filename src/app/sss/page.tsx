import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PhoneLinks } from "@/components/PhoneLinks";
import { WhatsAppLinks } from "@/components/WhatsAppLinks";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Sıkça Sorulan Sorular",
  description:
    "Erkam İnşaat hakkında en çok sorulan sorular: proje, ruhsat, kentsel dönüşüm, taahhüt ve iletişim.",
};

export default function FaqPage() {
  return (
    <div>
      <section className="relative h-[48vh] min-h-[340px] overflow-hidden">
        <Image
          src={company.aboutImages.detail}
          alt="Sıkça sorulan sorular"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/88 via-black/60 to-black/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-12 pt-28 md:px-8">
          <p className="text-[11px] uppercase tracking-[0.32em] text-gold-soft">SSS</p>
          <h1 className="font-display mt-4 max-w-3xl text-4xl leading-tight text-white md:text-6xl">
            Sıkça sorulan sorular
          </h1>
          <p className="mt-5 max-w-xl text-sm text-white/75 md:text-base">
            Proje, ruhsat, kentsel dönüşüm ve taahhüt süreçleriyle ilgili en çok merak edilenler.
          </p>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.3fr] lg:gap-16">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Yardım</p>
            <h2 className="font-display mt-4 text-3xl text-foreground md:text-4xl">
              Cevabını bulamadınız mı?
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted md:text-base">
              Size özel sorularınız için doğrudan ulaşın. Kısa bir görüşmeyle süreci netleştirelim.
            </p>
            <div className="mt-8 space-y-3 text-sm">
              <PhoneLinks linkClassName="text-gold-soft hover:text-gold" />
              <WhatsAppLinks
                className="space-y-2"
                linkClassName="inline-flex items-center gap-2 text-[#25D366] hover:text-[#3de07a]"
              />
              <a href={company.emailHref} className="block text-foreground/80 hover:text-gold">
                {company.email}
              </a>
            </div>
            <Link
              href="/iletisim"
              className="mt-10 inline-flex border border-gold bg-gold px-6 py-3 text-xs uppercase tracking-[0.18em] text-black transition hover:bg-gold-soft"
            >
              İletişim Formu
            </Link>
          </div>

          <FaqAccordion />
        </div>
      </section>
    </div>
  );
}
