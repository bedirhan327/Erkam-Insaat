export type Permit = {
  slug: string;
  title: string;
  project: string;
  location?: string;
  year?: string;
  /** Belge dosyası: public/media/ruhsatlar/ (pdf, jpg, png) */
  file: string;
  /** Kart önizlemesi (PDF için ilk sayfa görseli) */
  preview?: string;
  note?: string;
};

/**
 * İnşaat ruhsatı belgelerini buraya ekleyin.
 * Dosyaları `public/media/ruhsatlar/` klasörüne koyup file yolunu yazın.
 * PDF için mümkünse aynı isimde `-preview.png` ekleyin.
 */
export const permits: Permit[] = [
  {
    slug: "6765-parsel-yapi-ruhsati",
    title: "Yapı Ruhsatı",
    project: "6765 Parsel",
    location: "Güngören, İstanbul",
    year: "2023",
    file: "/media/ruhsatlar/6765-parsel-yapi-ruhsati.pdf",
    preview: "/media/ruhsatlar/6765-parsel-yapi-ruhsati-preview.png",
    note: "Güngören Belediyesi yapı ruhsat belgesi.",
  },
];

export function getPermitBySlug(slug: string) {
  return permits.find((p) => p.slug === slug);
}

export function isPdfPermit(file: string) {
  return file.toLowerCase().endsWith(".pdf");
}
