export const company = {
  name: "Erkam",
  legalName: "Erkam Mühendislik Mimarlık İnşaat Limited Şirketi",
  tagline: "Mühendislik | Mimarlık | İnşaat",
  owner: "Özkan Özyurt",
  ownerTitle: "İnşaat mühendisi",
  phones: [
    { display: "0532 614 4633", href: "tel:+905326144633", whatsapp: "905326144633" },
    { display: "0552 809 34 61", href: "tel:+905528093461", whatsapp: "905528093461" },
  ],
  phone: "0532 614 4633",
  phoneHref: "tel:+905326144633",
  email: "murathanozyurt3461@gmail.com",
  emailHref: "mailto:murathanozyurt3461@gmail.com",
  logo: "/logo-erkam.png",
  promoVideo: "/media/projeler/showreel-dikey.mp4",
  social: {
    instagram: "#",
    linkedin: "#",
  },
  aboutShort:
    "Erkam olarak mühendislik disiplini, mimari hassasiyet ve saha tecrübesini bir araya getirerek; proje, ruhsat ve taahhüt süreçlerinde güvenilir çözümler sunuyoruz.",
  aboutLong: `Erkam Mühendislik Mimarlık İnşaat Limited Şirketi; mimari uygulama, statik ve MEP projelerinden ruhsat süreçlerine, kentsel dönüşüm danışmanlığından anahtar teslim yapım ve teknik proje yönetimine kadar uçtan uca hizmet verir.

İnşaat mühendisi Özkan Özyurt liderliğinde; doğru mühendislik, şeffaf süreç yönetimi ve zamanında teslim anlayışıyla konut ve yapı projelerinde kalıcı değer üretmeyi hedefliyoruz.`,
  aboutImages: {
    // Premium / iddialı mimari görseller
    hero: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=1080&fit=crop&q=80",
    story: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&h=1600&fit=crop&q=80",
    detail: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=900&fit=crop&q=80",
    site: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=900&fit=crop&q=80",
    craft: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=900&fit=crop&q=80",
    contact: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1600&h=1200&fit=crop&q=80",
  },
} as const;

export const whatsappDefaultMessage =
  "Merhaba, Erkam İnşaat hakkında bilgi almak istiyorum.";

export function whatsappHref(
  number: string,
  message: string = whatsappDefaultMessage,
) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { href: "/", label: "Anasayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/hizmetler", label: "Hizmetlerimiz" },
  { href: "/projeler", label: "Projeler" },
  { href: "/ruhsatlar", label: "İnşaat Ruhsatlarımız" },
  { href: "/sss", label: "SSS" },
  { href: "/iletisim", label: "Bize Ulaşın" },
] as const;
