import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Hizmetlerimiz",
  description:
    "Proje & mühendislik, ruhsat süreçleri ve taahhüt & danışmanlık hizmetleri.",
};

export default function ServicesPage() {
  return (
    <div className="pt-20">
      <section className="px-5 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Hizmetlerimiz"
            title="Tek çatı altında uçtan uca yapı çözümleri"
            description="Proje üretiminden resmi süreçlere, taahhütten teknik danışmanlığa kadar Erkam ile ilerleyin."
          />
        </div>
      </section>

      <div className="space-y-0">
        {services.map((service, i) => (
          <section
            key={service.id}
            id={service.id}
            className="scroll-mt-24 border-t border-white/10"
          >
            <div
              className={`mx-auto grid max-w-7xl gap-0 lg:grid-cols-2 ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="relative min-h-[320px] lg:min-h-[520px]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-black/35" />
              </div>
              <div className="flex flex-col justify-center bg-surface px-6 py-12 md:px-12">
                <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
                  0{i + 1} · {service.eyebrow}
                </p>
                <h2 className="font-display mt-4 text-3xl text-foreground md:text-4xl">
                  {service.title}
                </h2>
                <p className="mt-5 text-sm leading-relaxed text-muted md:text-base">
                  {service.description}
                </p>
                <ul className="mt-8 space-y-3">
                  {service.items.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/hizmetler/${item.slug}`}
                        className="block border-l border-gold/60 pl-4 text-sm uppercase tracking-[0.12em] text-foreground/90 transition hover:text-gold"
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/iletisim"
                  className="mt-10 inline-flex w-fit text-sm uppercase tracking-[0.18em] text-gold hover:text-gold-soft"
                >
                  Teklif Alın →
                </Link>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
