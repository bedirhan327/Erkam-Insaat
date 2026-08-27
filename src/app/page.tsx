import Image from "next/image";
import Link from "next/link";
import { HeroServicesSlider } from "@/components/HeroServicesSlider";
import { ProjectsSlider } from "@/components/ProjectsSlider";
import { ContactCta } from "@/components/ContactCta";
import { company } from "@/data/company";

export default function HomePage() {
  return (
    <>
      <HeroServicesSlider />
      <ProjectsSlider />

      <section className="relative overflow-hidden">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[420px] lg:min-h-[640px]">
            <Image
              src={company.aboutImages.story}
              alt="Erkam İnşaat"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-black/20 lg:to-black/60" />
            <div className="absolute bottom-8 left-6 right-6 md:left-10">
              <p className="text-[11px] uppercase tracking-[0.28em] text-gold-soft">Sahibi</p>
              <p className="font-display mt-2 text-3xl text-white md:text-4xl">{company.owner}</p>
            </div>
          </div>

          <div className="relative flex flex-col justify-center bg-surface px-6 py-16 md:px-12 lg:px-16 lg:py-24">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,168,76,0.08),transparent_55%)]" />
            <div className="relative">
              <p className="text-[11px] uppercase tracking-[0.32em] text-gold">Hakkımızda</p>
              <h2 className="font-display mt-4 text-4xl leading-tight text-foreground md:text-5xl">
                Disiplinli mühendislik, kalıcı yapılar.
              </h2>
              <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted md:text-base">
                {company.aboutShort}
              </p>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  { label: "Proje & Mühendislik", src: company.aboutImages.detail },
                  { label: "Ruhsat Süreçleri", src: company.aboutImages.site },
                  { label: "Taahhüt", src: company.aboutImages.craft },
                ].map((item) => (
                  <div key={item.label} className="group overflow-hidden border border-white/10">
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={item.src}
                        alt={item.label}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-105"
                        sizes="200px"
                      />
                      <div className="absolute inset-0 bg-black/35" />
                      <p className="absolute inset-x-0 bottom-0 p-2 text-[10px] uppercase tracking-[0.14em] text-white">
                        {item.label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/hakkimizda"
                className="mt-10 inline-flex text-sm uppercase tracking-[0.2em] text-gold transition hover:text-gold-soft"
              >
                Detaylı İncele →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
