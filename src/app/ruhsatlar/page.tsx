import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { isPdfPermit, permits } from "@/data/permits";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "İnşaat Ruhsatlarımız",
  description:
    "Erkam İnşaat tarafından yürütülen projelerin inşaat ruhsatı ve resmi belge arşivi.",
};

export default function PermitsPage() {
  const hasPermits = permits.length > 0;

  return (
    <div className="pt-20">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.12),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <SectionHeading
            eyebrow="Belgeler"
            title="İnşaat ruhsatlarımız"
            description="Yaptığımız yapıların resmi inşaat ruhsatlarını bu bölümde paylaşıyoruz. Belgeler proje bazında arşivlenir."
          />
        </div>
      </section>

      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          {hasPermits ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {permits.map((permit) => {
                const pdf = isPdfPermit(permit.file);
                const thumb = permit.preview ?? (!pdf ? permit.file : null);

                return (
                  <article
                    key={permit.slug}
                    className="group overflow-hidden border border-white/10 bg-surface transition hover:border-gold/35"
                  >
                    <a
                      href={permit.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <div className="relative aspect-[3/4] overflow-hidden bg-[#f4f4f4]">
                        {thumb ? (
                          <>
                            <Image
                              src={thumb}
                              alt={`${permit.project} — ${permit.title}`}
                              fill
                              className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                            {pdf && (
                              <span className="absolute left-3 top-3 rounded-sm border border-white/20 bg-black/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold backdrop-blur-sm">
                                PDF
                              </span>
                            )}
                            <span className="absolute bottom-4 left-4 right-4 text-[10px] uppercase tracking-[0.2em] text-gold-soft">
                              {pdf ? "PDF’yi aç →" : "Belgeyi büyüt →"}
                            </span>
                          </>
                        ) : (
                          <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-[#0a0a0a] px-6 text-center">
                            <div className="flex h-20 w-16 flex-col overflow-hidden rounded-sm border border-gold/40 bg-[#141414]">
                              <div className="h-3 bg-gold/80" />
                              <div className="flex flex-1 flex-col justify-center gap-1.5 px-2.5 py-3">
                                <span className="block h-1 w-full bg-white/20" />
                                <span className="block h-1 w-[85%] bg-white/15" />
                                <span className="block h-1 w-[70%] bg-white/10" />
                                <span className="mt-2 block text-[9px] font-semibold tracking-[0.14em] text-gold">
                                  PDF
                                </span>
                              </div>
                            </div>
                            <p className="text-[11px] uppercase tracking-[0.22em] text-gold-soft">
                              Belgeyi aç →
                            </p>
                          </div>
                        )}
                      </div>
                    </a>
                    <div className="border-t border-white/10 p-5">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-gold">
                        {permit.title}
                      </p>
                      <h2 className="font-display mt-2 text-2xl text-foreground">
                        {permit.project}
                      </h2>
                      <p className="mt-2 text-sm text-muted">
                        {[permit.location, permit.year].filter(Boolean).join(" · ")}
                      </p>
                      {permit.note && (
                        <p className="mt-3 text-sm leading-relaxed text-muted/90">{permit.note}</p>
                      )}
                      <a
                        href={permit.file}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex text-xs uppercase tracking-[0.18em] text-gold transition hover:text-gold-soft"
                      >
                        {pdf ? "PDF’yi Aç →" : "Belgeyi Aç →"}
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="border border-dashed border-white/15 bg-[#0c0c0c] px-6 py-16 text-center md:px-12 md:py-24">
              <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Arşiv</p>
              <h2 className="font-display mt-4 text-3xl text-white md:text-4xl">
                Ruhsat belgelerimiz yakında eklenecek
              </h2>
              <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-muted md:text-base">
                Çıkardığımız inşaat ruhsatları bu sayfada yayınlanacak. Proje bazlı belge
                görselleri hazır olduğunda buradan incelenebilecek.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/projeler"
                  className="inline-flex border border-white/20 px-6 py-3 text-xs uppercase tracking-[0.18em] text-foreground transition hover:border-gold hover:text-gold"
                >
                  Projeleri İncele
                </Link>
                <Link
                  href="/iletisim"
                  className="inline-flex border border-gold bg-gold px-6 py-3 text-xs uppercase tracking-[0.18em] text-black transition hover:bg-gold-soft"
                >
                  Bize Ulaşın
                </Link>
              </div>
              <p className="mt-10 text-xs text-white/35">Belgeler için: {company.email}</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
