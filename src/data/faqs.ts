export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    id: "hizmet-kapsam",
    question: "Erkam hangi hizmetleri sunuyor?",
    answer:
      "Proje & mühendislik (mimari, statik, MEP), ruhsat ve resmi süreç yönetimi, kentsel dönüşüm danışmanlığı ile taahhüt ve teknik danışmanlık hizmetleri sunuyoruz. İhtiyacınıza göre tek bir hizmet veya uçtan uca paket olarak ilerleyebiliriz.",
  },
  {
    id: "proje-surec",
    question: "Proje süreci nasıl işliyor?",
    answer:
      "Ön görüşme ve ihtiyaç analiziyle başlarız. Ardından mevcut durum/yer tespiti, proje üretimi, gerekli onay ve ruhsat süreçleri, uygulama veya danışmanlık aşamaları planlanır. Her adımda sizi bilgilendirerek şeffaf ilerleriz.",
  },
  {
    id: "mimari-statik-mep",
    question: "Mimari, statik ve MEP projelerini birlikte mi hazırlıyorsunuz?",
    answer:
      "Evet. Mimari uygulama, statik & betonarme ve elektrik-mekanik (MEP) projelerini aynı çatı altında koordine ederiz. Disiplinler arası uyum sayesinde sahada uygulanabilir, çakışmasız çözümler üretiriz.",
  },
  {
    id: "ruhsat",
    question: "İnşaat ruhsatı ve izin süreçlerinde destek veriyor musunuz?",
    answer:
      "Evet. İnşaat ruhsatı ve ilgili izinlerin takibi, evrak hazırlığı ve kurum süreçlerinin yönetiminde yanınızdayız. Süreçte zaman kaybını azaltmak için belge ve takvim yönetimini disiplinli yürütürüz.",
  },
  {
    id: "hangi-belgeler",
    question: "Ruhsat için hangi belgeler gerekir?",
    answer:
      "Genellikle tapu, imar durumu, uygulama projeleri, yapı denetim ve ilgili kurum onayları gibi belgeler gerekir. Parsel ve yapı türüne göre liste değişebilir; ilk görüşmede size özel belge listesini netleştiririz.",
  },
  {
    id: "kentsel-donusum",
    question: "Kentsel dönüşüm danışmanlığı neleri kapsıyor?",
    answer:
      "Mevzuata uygun süreç danışmanlığı, teknik değerlendirme, ilgili kurumlarla koordinasyon ve proje/taahhüt tarafındaki yönlendirmeleri kapsar. Her parsel ve yapı için özel bir yol haritası çıkarılır.",
  },
  {
    id: "riskli-yapi",
    question: "Riskli yapı tespiti sonrası ne yapmalıyım?",
    answer:
      "Riskli yapı sürecinde hak sahipliği, yıkım-yapım seçenekleri, proje ve ruhsat adımları kritik hale gelir. Erkam olarak teknik ve süreç danışmanlığıyla doğru sırayı kurmanıza yardımcı oluruz.",
  },
  {
    id: "anahtar-teslim",
    question: "Anahtar teslim müteahhitlik yapıyor musunuz?",
    answer:
      "Evet. Müteahhitlik ve anahtar teslim yapım hizmeti sunuyoruz. Kalite, süre ve bütçe dengesini koruyarak saha yönetimini üstlenir; teknik danışmanlık ve proje yönetimiyle süreci kontrol altında tutarız.",
  },
  {
    id: "sadece-danismanlik",
    question: "Sadece teknik danışmanlık da alabilir miyim?",
    answer:
      "Evet. Proje yönetimi, saha kontrolü, mevcut müteahhit/proje ekibiyle koordinasyon veya ikinci görüş teknik danışmanlığı şeklinde de çalışabiliriz. Kapsamı ihtiyacınıza göre belirleriz.",
  },
  {
    id: "konut-ticari",
    question: "Hangi tür yapılarla çalışıyorsunuz?",
    answer:
      "Özellikle konut ve apartman projelerinde deneyimimiz güçlüdür. Bunun yanında ruhsat, proje ve taahhüt gerektiren çeşitli yapı süreçlerinde de destek veriyoruz. Projenizin türünü paylaşmanız yeterli.",
  },
  {
    id: "ucret-teklif",
    question: "Ücretlendirme ve teklif nasıl alınır?",
    answer:
      "Her proje kapsamına göre özel teklif hazırlanır. Kısa bir ön görüşme ve mevcut belgelerin paylaşımı sonrası size net bir yol ve maliyet çerçevesi sunarız. İletişim formundan veya telefonla teklif talebi oluşturabilirsiniz.",
  },
  {
    id: "odeme",
    question: "Ödeme planı nasıl ilerliyor?",
    answer:
      "Ödeme planı işin kapsamına göre aşamalı olarak belirlenir. Proje, ruhsat veya taahhüt paketlerinde ilerleme basamaklarına bağlı, şeffaf bir ödeme takvimi sunulur.",
  },
  {
    id: "sure",
    question: "Süreçler ne kadar sürer?",
    answer:
      "Süre; projenin türü, ruhsat durumu, belediye/kurum süreçleri ve saha koşullarına göre değişir. İlk görüşmede size gerçekçi bir takvim aralığı paylaşır, kritik aşamaları önceden planlarız.",
  },
  {
    id: "istanbul",
    question: "Hangi bölgelerde hizmet veriyorsunuz?",
    answer:
      "Özellikle İstanbul ve çevresinde aktifiz. Bahçelievler, Güngören ve benzeri bölgelerdeki tamamlanan apartman projelerimiz mevcuttur. Konum bilginizi paylaşarak uygunluğu birlikte değerlendirebiliriz.",
  },
  {
    id: "referans",
    question: "Referans projeleriniz neler?",
    answer:
      "Güncel tamamlanan projelerimiz arasında Manolya Apartman, Bahçelievler Apartmanı ve Güngören Apartmanı yer alır. Projeler sayfasından inceleyebilir, foto/video arşivi geldikçe güncellenen içerikleri takip edebilirsiniz.",
  },
  {
    id: "iletisim",
    question: "Size nasıl ulaşabilirim?",
    answer:
      "0532 614 4633 numaralı telefondan, murathanozyurt3461@gmail.com adresinden veya sitedeki iletişim formundan bize ulaşabilirsiniz. Yetkili: Özkan Özyurt.",
  },
];
