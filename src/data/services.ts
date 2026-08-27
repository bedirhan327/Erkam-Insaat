export type ServiceItem = {
  title: string;
};

export type ServiceGroup = {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  summary: string;
  description: string;
  items: ServiceItem[];
  image: string;
};

export const services: ServiceGroup[] = [
  {
    id: "muhendislik",
    slug: "proje-muhendislik",
    title: "Proje & Mühendislik Hizmetleri",
    shortTitle: "Proje & Mühendislik",
    eyebrow: "Hizmetlerimiz",
    summary:
      "Mimari, statik ve MEP disiplinlerini tek çatı altında bütüncül proje çözümleriyle sunuyoruz.",
    description:
      "Uygulama projelerinden detay çözümlerine kadar mühendislik ve mimarlık süreçlerini koordine ederek, sahada uygulanabilir ve yönetmeliklere uygun dokümantasyon üretiyoruz.",
    items: [
      { title: "Mimari Uygulama Projeleri" },
      { title: "Statik & Betonarme Projeleri" },
      { title: "Elektrik & Mekanik (MEP) Projeleri" },
    ],
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1920&h=1080&fit=crop&q=80",
  },
  {
    id: "ruhsat",
    slug: "ruhsat-resmi-surec",
    title: "Ruhsat & Resmi Süreç Yönetimi",
    shortTitle: "Ruhsat & Resmi Süreç",
    eyebrow: "Hizmetlerimiz",
    summary:
      "İnşaat ruhsatı, izin takibi ve kentsel dönüşüm süreçlerini planlı ve şeffaf yönetiyoruz.",
    description:
      "Belediye ve kurum süreçlerini yakından takip ederek ruhsat, izin ve kentsel dönüşüm danışmanlığında zaman kaybını azaltıyor; doğru belge ve doğru zamanlamayla ilerliyoruz.",
    items: [
      { title: "İnşaat Ruhsatı ve İzin Süreç Takibi" },
      { title: "Kentsel Dönüşüm Danışmanlığı" },
    ],
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=1080&fit=crop&q=80",
  },
  {
    id: "taahhut",
    slug: "taahhut-danismanlik",
    title: "Taahhüt & Danışmanlık",
    shortTitle: "Taahhüt & Danışmanlık",
    eyebrow: "Hizmetlerimiz",
    summary:
      "Anahtar teslim müteahhitlik ve teknik proje yönetimi ile sahayı disiplinli şekilde yönetiyoruz.",
    description:
      "Müteahhitlikten teknik danışmanlığa kadar; kalite, bütçe ve süre dengesiyle anahtar teslim yapım ve saha proje yönetimi sunuyoruz.",
    items: [
      { title: "Müteahhitlik & Anahtar Teslim Yapım" },
      { title: "Teknik Danışmanlık & Proje Yönetimi" },
    ],
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&h=1080&fit=crop&q=80",
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
