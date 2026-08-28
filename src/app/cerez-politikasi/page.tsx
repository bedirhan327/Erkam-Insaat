import type { Metadata } from "next";
import Link from "next/link";
import { PhoneLinks } from "@/components/PhoneLinks";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Çerez Politikası",
  description: `${company.name} çerez bildirimi ve tercihleri hakkında bilgilendirme.`,
};

export default function CerezPolitikasiPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-28 md:px-8 md:pt-32">
      <p className="text-xs uppercase tracking-[0.22em] text-gold">Yasal</p>
      <h1 className="mt-3 font-display text-4xl text-foreground md:text-5xl">
        Çerez Politikası
      </h1>
      <p className="mt-4 text-sm text-muted">
        Son güncelleme: {new Date().getFullYear()}
      </p>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-foreground/85">
        <section>
          <h2 className="text-lg font-semibold text-gold-soft">1. Çerez nedir?</h2>
          <p className="mt-2 text-muted">
            Çerezler, web sitesini ziyaret ettiğinizde tarayıcınıza kaydedilen küçük metin
            dosyalarıdır. Sitenin düzgün çalışmasını sağlar, tercihlerinizi hatırlar ve
            (izin verirseniz) kullanım deneyimini iyileştirmeye yardımcı olur.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gold-soft">2. Kullandığımız çerez türleri</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
            <li>
              <strong className="text-foreground">Zorunlu çerezler:</strong> Güvenlik, oturum
              ve temel site işlevleri için gereklidir. Bunlar olmadan site düzgün çalışmaz.
            </li>
            <li>
              <strong className="text-foreground">Analitik çerezler:</strong> Trafik ve
              kullanım ölçümü için; yalnızca onayınızla etkinleşir.
            </li>
            <li>
              <strong className="text-foreground">Pazarlama çerezleri:</strong> İçerik /
              iletişim kişiselleştirmesi için; yalnızca onayınızla etkinleşir.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gold-soft">3. Rızanız</h2>
          <p className="mt-2 text-muted">
            Zorunlu olmayan çerezler, açık rızanız olmadan kullanılmaz. Tercihlerinizi
            istediğiniz zaman tarayıcı ayarlarından veya site üzerindeki çerez
            bildiriminden güncelleyebilirsiniz.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gold-soft">4. İletişim</h2>
          <p className="mt-2 text-muted">
            Çerezler hakkında sorularınız için{" "}
            <a href={company.emailHref} className="text-gold-soft underline underline-offset-2">
              {company.email}
            </a>{" "}
            veya{" "}
            <PhoneLinks
              inline
              linkClassName="text-gold-soft underline underline-offset-2"
            />{" "}
            üzerinden bize ulaşabilirsiniz.
          </p>
        </section>
      </div>

      <Link
        href="/"
        className="mt-12 inline-flex text-sm text-gold transition hover:text-gold-soft"
      >
        ← Anasayfaya dön
      </Link>
    </div>
  );
}
