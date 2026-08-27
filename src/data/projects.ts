export type Project = {
  slug: string;
  title: string;
  location: string;
  status: string;
  summary: string;
  description: string;
  image: string;
  gallery: string[];
  video?: string;
};

export const projects: Project[] = [
  {
    slug: "manolya-apartman",
    title: "Manolya Apartmanı",
    location: "İstanbul",
    status: "Tamamlandı",
    summary:
      "Modern cephe detayları ve özenli uygulama ile tamamlanan konut sitesi.",
    description:
      "Manolya Apartmanı; planlama, uygulama ve saha koordinasyonunun bütüncül yönetildiği bir konut yapısıdır. Drone çekimleri ve saha fotoğraflarıyla belgelenen projede estetik ile işlev dengelenmiş, kaliteli işçilik ve zamanında teslim önceliklendirilmiştir.",
    image: "/projeler/manolya/hero.jpg",
    gallery: [
      "/projeler/manolya/gallery-01.jpg",
      "/projeler/manolya/gallery-02.jpg",
      "/projeler/manolya/gallery-03.jpg",
      "/projeler/manolya/hero.jpg",
    ],
    video: "/projeler/manolya/drone.mp4",
  },
  {
    slug: "bahcelievler-apartmani",
    title: "Bahçelievler Apartmanı",
    location: "Bahçelievler, İstanbul",
    status: "Tamamlandı",
    summary:
      "Şehir dokusuna uyumlu, sağlam mühendislik altyapısıyla hayata geçen apartman projesi.",
    description:
      "Bahçelievler Apartmanı; ruhsat süreçlerinden uygulama detaylarına kadar Erkam’ın saha ve mühendislik yaklaşımıyla yürütülmüş bir konut yatırımındır. Drone çekimleri ve saha fotoğraflarıyla belgelenen projede dayanıklılık, kullanılabilirlik ve teslim kalitesi önceliklendirilmiştir.",
    image: "/projeler/bahcelievler/hero.jpg",
    gallery: [
      "/projeler/bahcelievler/gallery-02.jpg",
      "/projeler/bahcelievler/gallery-03.jpg",
      "/projeler/bahcelievler/gallery-04.jpg",
      "/projeler/bahcelievler/gallery-05.jpg",
      "/projeler/bahcelievler/gallery-06.jpg",
      "/projeler/bahcelievler/gallery-07.jpg",
    ],
    video: "/projeler/bahcelievler/drone.mp4",
  },
  {
    slug: "gungoren-apartmani",
    title: "Güngören Apartmanı",
    location: "Güngören, İstanbul",
    status: "Tamamlandı",
    summary:
      "Pratik plan şeması ve kaliteli uygulama ile tamamlanan güncel konut yapısı.",
    description:
      "Güngören Apartmanı; teknik disiplin, saha kontrolü ve teslim sürecinin dikkatle yönetildiği bir projedir. Drone çekimleri ve saha fotoğraflarıyla belgelenen yapıda dayanıklılık, kullanılabilirlik ve teslim kalitesi önceliklendirilmiştir.",
    image: "/projeler/gungoren/hero.jpg",
    gallery: [
      "/projeler/gungoren/gallery-02.jpg",
      "/projeler/gungoren/gallery-03.jpg",
      "/projeler/gungoren/gallery-04.jpg",
      "/projeler/gungoren/gallery-05.jpg",
      "/projeler/gungoren/gallery-06.jpg",
      "/projeler/gungoren/gallery-07.jpg",
    ],
    video: "/projeler/gungoren/drone.mp4",
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
