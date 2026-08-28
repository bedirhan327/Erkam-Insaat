import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { company, whatsappHref } from "@/data/company";

export const metadata: Metadata = {
  title: "Bize Ulaşın",
  description: "Erkam İnşaat iletişim bilgileri ve mesaj formu.",
};

const channels: Array<
  | { label: string; phones: typeof company.phones; hint: string }
  | { label: string; whatsapps: typeof company.phones; hint: string }
  | { label: string; value: string; href: string; hint: string }
> = [
  {
    label: "Telefon",
    phones: company.phones,
    hint: "Hafta içi hızlı dönüş",
  },
  {
    label: "WhatsApp",
    whatsapps: company.phones,
    hint: "Anında mesaj gönderin",
  },
  {
    label: "E-posta",
    value: company.email,
    href: company.emailHref,
    hint: "Teklif ve bilgi talepleri",
  },
  {
    label: "Yetkili",
    value: `${company.owner} — ${company.ownerTitle}`,
    href: company.phoneHref,
    hint: "Doğrudan iletişim",
  },
];

export default function ContactPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[52vh] min-h-[380px] overflow-hidden">
        <Image
          src={company.aboutImages.contact}
          alt="Erkam İnşaat iletişim"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/88 via-black/60 to-black/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-14 pt-28 md:px-8">
          <p className="text-[11px] uppercase tracking-[0.32em] text-gold-soft">Bize Ulaşın</p>
          <h1 className="font-display mt-4 max-w-3xl text-4xl leading-tight text-white md:text-6xl">
            Projeniz için ilk adımı atın
          </h1>
          <p className="mt-5 max-w-xl text-sm text-white/75 md:text-base">
            Telefon, e-posta veya form üzerinden bize yazın. En kısa sürede dönüş yapacağız.
          </p>
        </div>
      </section>

      {/* Contact cards */}
      <section className="relative z-10 -mt-10 px-5 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {channels.map((item) =>
            "phones" in item ? (
              <div
                key={item.label}
                className="border border-white/10 bg-[#121212]/95 p-6 backdrop-blur-md"
              >
                <p className="text-[11px] uppercase tracking-[0.22em] text-gold">{item.label}</p>
                <div className="mt-3 space-y-2">
                  {item.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="block font-display text-xl text-foreground transition hover:text-gold-soft md:text-2xl"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
                <p className="mt-3 text-xs text-muted">{item.hint}</p>
              </div>
            ) : "whatsapps" in item ? (
              <div
                key={item.label}
                className="border border-[#25D366]/25 bg-[#121212]/95 p-6 backdrop-blur-md"
              >
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#25D366]">
                  {item.label}
                </p>
                <div className="mt-3 space-y-2">
                  {item.whatsapps.map((phone) => (
                    <a
                      key={phone.whatsapp}
                      href={whatsappHref(phone.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block font-display text-xl text-[#25D366] transition hover:text-[#3de07a] md:text-2xl"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
                <p className="mt-3 text-xs text-muted">{item.hint}</p>
              </div>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="group border border-white/10 bg-[#121212]/95 p-6 backdrop-blur-md transition hover:border-gold/40 hover:bg-[#161616]"
              >
                <p className="text-[11px] uppercase tracking-[0.22em] text-gold">{item.label}</p>
                <p className="mt-3 break-all font-display text-xl text-foreground transition group-hover:text-gold-soft md:text-2xl">
                  {item.value}
                </p>
                <p className="mt-3 text-xs text-muted">{item.hint}</p>
              </a>
            ),
          )}
        </div>
      </section>

      {/* Form + image */}
      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl items-stretch gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="relative hidden min-h-[560px] overflow-hidden lg:block">
            <Image
              src={company.aboutImages.story}
              alt="Erkam proje ve saha"
              fill
              className="object-cover"
              sizes="50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/20" />
            <div className="absolute inset-x-0 bottom-0 p-8">
              <p className="text-[11px] uppercase tracking-[0.24em] text-gold-soft">Erkam</p>
              <p className="font-display mt-3 text-3xl text-white">
                Mühendislik, mimarlık ve inşaatta güvenilir çözüm ortağı.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-[10px] uppercase tracking-[0.16em] text-white/70">
                <span className="border border-white/20 px-3 py-1.5">Proje</span>
                <span className="border border-white/20 px-3 py-1.5">Ruhsat</span>
                <span className="border border-white/20 px-3 py-1.5">Taahhüt</span>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      {/* Bottom CTA band */}
      <section className="relative overflow-hidden border-t border-white/10">
        <div className="absolute inset-0">
          <Image
            src={company.aboutImages.site}
            alt=""
            fill
            className="object-cover opacity-35"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/75" />
        </div>
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-20 md:flex-row md:items-center md:px-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Hızlı İletişim</p>
            <h2 className="font-display mt-3 text-3xl text-white md:text-4xl">
              Hemen arayın veya WhatsApp&apos;tan yazın
            </h2>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-3 sm:flex-row">
              {company.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="inline-flex border border-gold bg-gold px-8 py-3.5 text-sm uppercase tracking-[0.18em] text-black transition hover:bg-gold-soft"
                >
                  {phone.display}
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              {company.phones.map((phone) => (
                <a
                  key={phone.whatsapp}
                  href={whatsappHref(phone.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#25D366] bg-[#25D366] px-8 py-3.5 text-sm uppercase tracking-[0.18em] text-white transition hover:bg-[#20bd5a]"
                >
                  WhatsApp · {phone.display}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
