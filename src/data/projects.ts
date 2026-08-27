export type Project = {
  slug: string;
  title: string;
  location: string;
  status: string;
  summary: string;
  description: string;
  image: string;
  gallery: string[];
};

export const projects: Project[] = [
  {
    slug: "manolya-apartman",
    title: "Manolya Apartman",
    location: "İstanbul",
    status: "Tamamlandı",
    summary:
      "Modern yaşam konforunu öne çıkaran, özenli detaylarla tamamlanan konut projesi.",
    description:
      "Manolya Apartman; planlama, uygulama ve saha koordinasyonunun bütüncül yönetildiği bir konut yapısıdır. Estetik ile işlevi dengelerken kaliteli işçilik ve zamanında teslim odaklı ilerlenmiştir.",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1920&h=1080&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=800&fit=crop&q=80",
    ],
  },
  {
    slug: "bahcelievler-apartmani",
    title: "Bahçelievler Apartmanı",
    location: "Bahçelievler, İstanbul",
    status: "Tamamlandı",
    summary:
      "Şehir dokusuna uyumlu, sağlam mühendislik altyapısıyla hayata geçen apartman projesi.",
    description:
      "Bahçelievler Apartmanı; ruhsat süreçlerinden uygulama detaylarına kadar Erkam’ın saha ve mühendislik yaklaşımıyla yürütülmüş bir konut yatırımındır. Dayanıklılık, kullanılabilirlik ve teslim kalitesi önceliklendirilmiştir.",
    image:
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?w=1920&h=1080&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&h=800&fit=crop&q=80",
    ],
  },
  {
    slug: "gungoren-apartmani",
    title: "Güngören Apartmanı",
    location: "Güngören, İstanbul",
    status: "Tamamlandı",
    summary:
      "Pratik plan şeması ve kaliteli uygulama ile tamamlanan güncel konut yapısı.",
    description:
      "Güngören Apartmanı; teknik disiplin, saha kontrolü ve teslim sürecinin dikkatle yönetildiği bir projedir. Fotoğraf ve video arşivi yakında eklenecektir.",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&h=1080&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&h=800&fit=crop&q=80",
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
