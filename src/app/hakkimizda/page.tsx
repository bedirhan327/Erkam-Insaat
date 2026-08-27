import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: company.aboutShort,
};

const values = [
  {
    title: "Mühendislik Disiplini",
    text: "Uygulanabilir proje dokümantasyonu ve saha gerçekleriyle uyumlu teknik çözümler.",
    image: company.aboutImages.detail,
  },
  {
    title: "Şeffaf Süreç",
    text: "Ruhsat ve resmi takipte net iletişim, doğru zamanlama ve belge yönetimi.",
    image: company.aboutImages.site,
  },
  {
    title: "Teslim Odaklılık",
    text: "Taahhüt ve danışmanlıkta kalite, süre ve bütçe dengesini koruyan yaklaşım.",
    image: company.aboutImages.craft,
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[58vh] min-h-[420px] overflow-hidden">
        <Image
          src={company.aboutImages.hero}
          alt="Erkam İnşaat saha ve mühendislik"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-14 pt-28 md:px-8">
          <p className="text-[11px] uppercase tracking-[0.32em] text-gold-soft">Hakkımızda</p>
          <h1 className="font-display mt-4 max-w-3xl text-4xl leading-tight text-white md:text-6xl">
            Disiplinli mühendislik, kalıcı yapılar
          </h1>
          <p className="mt-5 max-w-xl text-sm text-white/75 md:text-base">{company.legalName}</p>
        </div>
      </section>

      {/* Story split */}
      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={company.aboutImages.story}
                alt="İnşaat sahası"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-2 hidden w-[46%] overflow-hidden border border-gold/30 shadow-2xl md:block lg:-right-8">
              <div className="relative aspect-[4/3]">
                <Image
                  src={company.aboutImages.detail}
                  alt="Proje detayı"
                  fill
                  className="object-cover"
                  sizes="30vw"
                />
              </div>
            </div>
            <div className="absolute -left-3 top-8 hidden border border-gold/40 bg-black/70 px-5 py-4 backdrop-blur-md lg:block">
              <p className="text-[10px] uppercase tracking-[0.22em] text-gold">Sahibi</p>
              <p className="font-display mt-1 text-xl text-gold-soft">{company.owner}</p>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Hikayemiz"
              title="Erkam ile güvenilir yapı süreçleri"
              description={company.aboutShort}
            />
            <div className="mt-8 space-y-5 text-sm leading-relaxed text-muted md:text-base">
              {company.aboutLong.split("\n\n").map((para) => (
                <p key={para.slice(0, 28)}>{para}</p>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/hizmetler"
                className="inline-flex border border-gold bg-gold px-6 py-3 text-xs uppercase tracking-[0.18em] text-black transition hover:bg-gold-soft"
              >
                Hizmetlerimiz
              </Link>
              <Link
                href="/iletisim"
                className="inline-flex border border-white/20 px-6 py-3 text-xs uppercase tracking-[0.18em] text-foreground transition hover:border-gold hover:text-gold"
              >
                İletişime Geç
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Wide image band */}
      <section className="relative h-[42vh] min-h-[280px] overflow-hidden">
        <Image
          src={company.aboutImages.site}
          alt="Modern yapı"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 flex items-center justify-center px-5 text-center">
          <p className="font-display max-w-3xl text-3xl text-white md:text-5xl">
            Teknik güç ile estetiği birleştirerek geleceğe değer katan yapılar inşa ediyoruz.
          </p>
        </div>
      </section>

      {/* Values with images */}
      <section className="bg-surface px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Değerlerimiz"
            title="Her projede aynı standart"
            description="Saha, ofis ve resmi süreçlerde aynı disiplinle ilerleriz."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {values.map((item) => (
              <article
                key={item.title}
                className="group overflow-hidden border border-white/10 bg-background/40 transition hover:border-gold/35"
              >
                <div className="relative aspect-[16/11] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl text-gold-soft">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Owner / contact */}
      <section className="border-t border-white/10 px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-7xl overflow-hidden border border-white/10 lg:grid-cols-2">
          <div className="relative min-h-[320px]">
            <Image
              src={company.aboutImages.craft}
              alt="Teknik çalışma"
              fill
              className="object-cover"
              sizes="50vw"
            />
            <div className="absolute inset-0 bg-black/45" />
          </div>
          <div className="flex flex-col justify-center bg-[#0c0c0c] p-8 md:p-12">
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Kurucu / Sahip</p>
            <p className="font-display mt-4 text-4xl text-gold-soft md:text-5xl">{company.owner}</p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
              Proje, ruhsat ve taahhüt süreçlerinde güvenilir bir iş ortağı arıyorsanız bizimle
              iletişime geçin.
            </p>
            <div className="mt-8 space-y-2 text-sm">
              <a href={company.phoneHref} className="block text-foreground hover:text-gold">
                {company.phone}
              </a>
              <a href={company.emailHref} className="block text-foreground/80 hover:text-gold">
                {company.email}
              </a>
            </div>
            <Link
              href="/iletisim"
              className="mt-10 inline-flex w-fit border border-gold px-6 py-3 text-xs uppercase tracking-[0.18em] text-gold transition hover:bg-gold hover:text-black"
            >
              Bize Ulaşın →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
