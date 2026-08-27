"use client";

import { FormEvent, useState } from "react";
import { company } from "@/data/company";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "");
    const phone = String(form.get("phone") || "");
    const subjectField = String(form.get("subject") || "");
    const message = String(form.get("message") || "");
    const subject = encodeURIComponent(
      `Erkam İnşaat — ${subjectField || "İletişim"} (${name})`
    );
    const body = encodeURIComponent(
      `Ad Soyad: ${name}\nTelefon: ${phone}\nKonu: ${subjectField}\n\nMesaj:\n${message}`
    );
    window.location.href = `${company.emailHref}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const fieldClass =
    "mt-2 w-full border border-white/12 bg-black/35 px-4 py-3.5 text-sm text-foreground outline-none transition placeholder:text-white/25 focus:border-gold/70 focus:bg-black/50";

  return (
    <form
      onSubmit={onSubmit}
      className="relative overflow-hidden border border-white/10 bg-[#101010]/90 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-sm md:p-9"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Mesaj Formu</p>
      <h3 className="font-display mt-3 text-3xl text-foreground">Bize yazın</h3>
      <p className="mt-2 text-sm text-muted">
        Form gönderiminde e-posta uygulamanız açılır.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="block text-[11px] uppercase tracking-[0.18em] text-steel">
          Ad Soyad
          <input name="name" required placeholder="Adınız soyadınız" className={fieldClass} />
        </label>
        <label className="block text-[11px] uppercase tracking-[0.18em] text-steel">
          Telefon
          <input name="phone" required placeholder="05XX XXX XX XX" className={fieldClass} />
        </label>
      </div>

      <label className="mt-5 block text-[11px] uppercase tracking-[0.18em] text-steel">
        Konu
        <select name="subject" className={`${fieldClass} appearance-none`} defaultValue="Genel Bilgi">
          <option>Genel Bilgi</option>
          <option>Proje & Mühendislik</option>
          <option>Ruhsat & Resmi Süreç</option>
          <option>Taahhüt & Danışmanlık</option>
          <option>Teklif Talebi</option>
        </select>
      </label>

      <label className="mt-5 block text-[11px] uppercase tracking-[0.18em] text-steel">
        Mesaj
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Projenizden kısaca bahsedin..."
          className={`${fieldClass} resize-y`}
        />
      </label>

      <button
        type="submit"
        className="mt-8 w-full border border-gold bg-gold px-5 py-3.5 text-sm uppercase tracking-[0.2em] text-black transition hover:bg-gold-soft"
      >
        Mesaj Gönder
      </button>

      {sent && (
        <p className="mt-4 text-sm text-gold-soft">
          E-posta uygulamanız açılıyor. Gönderimi tamamlayabilirsiniz.
        </p>
      )}
    </form>
  );
}
