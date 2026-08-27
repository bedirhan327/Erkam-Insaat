export type ServiceItem = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  highlights: string[];
  image: string;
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
      {
        slug: "mimari-uygulama-projeleri",
        title: "Mimari Uygulama Projeleri",
        summary:
          "Fonksiyonel, yönetmeliklere uygun ve sahada uygulanabilir mimari uygulama projeleri hazırlıyoruz.",
        description:
          "Mimari uygulama projelerinde; plan, kesit, görünüş ve detay çözümlerini bütüncül ele alırız. İmar ve ilgili yönetmeliklere uygunluk, kullanılabilirlik ve estetik dengeyi koruyarak saha ekiplerinin net ilerleyebileceği dokümantasyon üretiriz. Ruhsat sürecine hazır, disiplinler arası uyumlu mimari setler hazırlanır.",
        highlights: [
          "İmar ve yönetmelik uyumlu planlama",
          "Uygulama paftaları ve detay çözümleri",
          "Ruhsat dosyasına uygun mimari set",
          "Statik ve MEP ile koordinasyon",
        ],
        image:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&h=1000&fit=crop&q=80",
      },
      {
        slug: "statik-betonarme-projeleri",
        title: "Statik & Betonarme Projeleri",
        summary:
          "Güvenli, ekonomik ve yönetmeliklere uygun statik ve betonarme hesap-proje hizmeti sunuyoruz.",
        description:
          "Statik ve betonarme projelerde taşıyıcı sistem çözümlerini; deprem yönetmeliği, zemin koşulları ve mimari kararlarla uyumlu şekilde tasarlarız. Hesap raporları, kalıp-donatı planları ve uygulama detaylarıyla sahada güvenli ilerlemeyi destekleriz.",
        highlights: [
          "Deprem yönetmeliğine uygun hesap",
          "Taşıyıcı sistem optimizasyonu",
          "Kalıp ve donatı projeleri",
          "Mimari ile entegre çözüm",
        ],
        image:
          "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&h=1000&fit=crop&q=80",
      },
      {
        slug: "elektrik-mekanik-mep-projeleri",
        title: "Elektrik & Mekanik (MEP) Projeleri",
        summary:
          "Elektrik, mekanik ve tesisat sistemlerini mimari-statik ile uyumlu MEP projeleriyle çözüyoruz.",
        description:
          "MEP projelerinde elektrik, mekanik, sıhhi tesisat ve ilgili sistemleri bütüncül planlarız. Enerji verimliliği, konfor ve bakım kolaylığını gözeterek; uygulama ve ruhsat süreçlerine uygun elektrik-mekanik setler hazırlarız.",
        highlights: [
          "Elektrik ve aydınlatma projeleri",
          "Mekanik ve sıhhi tesisat çözümleri",
          "Disiplinler arası çakışma kontrolü",
          "Uygulama ve ruhsat uyumu",
        ],
        image:
          "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&h=1000&fit=crop&q=80",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&h=1080&fit=crop&q=80",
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
      {
        slug: "insaat-ruhsati-izin-surec-takibi",
        title: "İnşaat Ruhsatı ve İzin Süreç Takibi",
        summary:
          "Ruhsat ve izin evraklarını planlı yöneterek kurum süreçlerinde zaman kaybını azaltıyoruz.",
        description:
          "İnşaat ruhsatı ve gerekli izinlerin takibinde belge listesi, dosya hazırlığı, belediye/kurum başvuruları ve süreç izlemeyi üstleniriz. Eksik veya hatalı evrak kaynaklı gecikmeleri önlemek için her adımı kontrol altında tutarız.",
        highlights: [
          "Belge ve dosya yönetimi",
          "Belediye / kurum başvuru takibi",
          "Eksik-evrak önleme",
          "Şeffaf süreç bilgilendirmesi",
        ],
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&h=1000&fit=crop&q=80",
      },
      {
        slug: "kentsel-donusum-danismanligi",
        title: "Kentsel Dönüşüm Danışmanlığı",
        summary:
          "Riskli yapı ve kentsel dönüşüm süreçlerinde teknik ve süreç danışmanlığı sunuyoruz.",
        description:
          "Kentsel dönüşümde hak sahipliği, teknik değerlendirme, proje-ruhsat yolu ve uygulama senaryolarını netleştiririz. Mevzuata uygun ilerleyerek doğru kararları doğru zamanda almanıza yardımcı oluruz.",
        highlights: [
          "Teknik ve süreç yol haritası",
          "Mevzuata uygun yönlendirme",
          "Kurum koordinasyonu",
          "Proje / taahhüt entegrasyonu",
        ],
        image:
          "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1600&h=1000&fit=crop&q=80",
      },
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
      {
        slug: "muteahhitlik-anahtar-teslim-yapim",
        title: "Müteahhitlik & Anahtar Teslim Yapım",
        summary:
          "Kalite, süre ve bütçe dengesinde anahtar teslim yapım ve saha yönetimi sağlıyoruz.",
        description:
          "Anahtar teslim müteahhitlikte planlama, saha organizasyonu, tedarik ve uygulama kontrolünü tek elden yönetiriz. Teslim kalitesini ön planda tutarak sürecin her aşamasında görünürlük ve disiplin sağlarız.",
        highlights: [
          "Anahtar teslim uygulama",
          "Saha organizasyonu ve kontrol",
          "Süre / bütçe takibi",
          "Teslim odaklı kalite yönetimi",
        ],
        image:
          "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&h=1000&fit=crop&q=80",
      },
      {
        slug: "teknik-danismanlik-proje-yonetimi",
        title: "Teknik Danışmanlık & Proje Yönetimi",
        summary:
          "Mevcut ekiplerinizle uyumlu teknik danışmanlık ve proje yönetimi hizmeti veriyoruz.",
        description:
          "Teknik danışmanlık ve proje yönetiminde; planlama, koordinasyon, saha kontrolü ve karar destek süreçlerini üstleniriz. Kendi müteahhitiniz veya proje ekibiniz olsa bile ikinci göz ve süreç disipliniyle ilerlersiniz.",
        highlights: [
          "Proje planlama ve koordinasyon",
          "Saha / teknik kontrol",
          "İkinci görüş danışmanlığı",
          "Risk ve süre yönetimi",
        ],
        image:
          "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1600&h=1000&fit=crop&q=80",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&h=1080&fit=crop&q=80",
  },
];

export function getAllServiceItems() {
  return services.flatMap((group) =>
    group.items.map((item) => ({
      ...item,
      groupId: group.id,
      groupTitle: group.title,
      groupShortTitle: group.shortTitle,
    }))
  );
}

export function getServiceItemBySlug(slug: string) {
  return getAllServiceItems().find((item) => item.slug === slug);
}

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getServiceGroupByItemSlug(slug: string) {
  return services.find((group) => group.items.some((item) => item.slug === slug));
}
