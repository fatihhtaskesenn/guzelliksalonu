export interface ServiceDetailContent {
  subtitle: string;
  overview: string;
  benefits: string[];
  steps: string[];
  aftercare: string;
}

const SERVICE_DETAILS_BY_NAME: Record<string, ServiceDetailContent> = {
  "LED Işık Terapisi": {
    subtitle: "Hücresel Yenilenme & Işıltı Terapisi",
    overview:
      "LED Işık Terapisi, farklı dalga boylarındaki güvenli ışık enerjisini kullanarak cildin alt katmanlarını uyarır. Ağrısız, iğnesiz ve dinlendirici bu uygulama; kolajen sentezini destekler, kızarıklık görünümünü yatıştırır ve cilde doğal bir parlaklık kazandırır.",
    benefits: [
      "Kolajen ve elastin üretimini destekleyerek ince çizgi görünümünü yumuşatır.",
      "Cilt tonu eşitsizliklerini dengeler ve mat görünümü canlandırır.",
      "Hassas ve akneye yatkın ciltlerde yatıştırıcı etki sağlar.",
      "İşlem sonrası iyileşme süresi gerektirmez; hemen günlük yaşama dönülebilir.",
    ],
    steps: [
      "Cilt tipinize uygun nazik temizleme ve hazırlık",
      "Göz koruyucu gözlük ile konforlu pozisyonlandırma",
      "Cilt ihtiyacına göre seçilen dalga boyunda LED fototerapi seansı",
      "Yatıştırıcı hyaluronik serum ve güneş koruyucu ile bitiriş",
    ],
    aftercare:
      "Uygulama sonrasında cildinizi nemli tutmanız ve gündüz saatlerinde yüksek faktörlü güneş koruyucu kullanmanız önerilir.",
  },
  "Yüz Masajı & Cilt Bakımı": {
    subtitle: "Lenf Drenaj & Derin Nem Ritüeli",
    overview:
      "Günlük stres ve yorgunluğun ciltteki izlerini silmek için tasarlanan bu bakım; özel ritmik yüz masajı teknikleriyle kan dolaşımını hızlandırır, ödem görünümünü azaltır ve cildi yoğun nemlendirici aktiflerle besler.",
    benefits: [
      "Yüz kaslarını gevşetir ve ödem kaynaklı şişkinliği azaltır.",
      "Cildin nem bariyerini güçlendirerek dolgun ve esnek bir his bırakır.",
      "Kan dolaşımını destekleyerek sağlıklı ve taze bir renk tonu sağlar.",
    ],
    steps: [
      "Çift aşamalı arındırma ve sıcak kompres ile gözenek yumuşatma",
      "Cilt yapısına uygun vitamin ve peptit serum uygulaması",
      "Lenf drenaj ve lifting odaklı uzman yüz-boyun masajı",
      "Yoğun nem maskesi ve koruyucu bakım kremi",
    ],
    aftercare:
      "Bakım günü cildinize ağır makyaj uygulamamanız ve bol su tüketmeniz etkinin kalıcılığını artırır.",
  },
  "Protez Tırnak & Kalıcı Oje": {
    subtitle: "Zarif El Estetiği & Uzun Süreli Parlaklık",
    overview:
      "Doğal tırnak yapısını koruyarak estetik uzunluk ve form kazandıran protez tırnak uygulamamız, hijyenik sterilizasyon kuralları eşliğinde gerçekleştirilir. Kalıcı oje ile haftalarca soyulmadan ve matlaşmadan kusursuz bir görünüm elde edersiniz.",
    benefits: [
      "Kırılgan ve kısa tırnaklara doğal, ince ve dayanıklı form kazandırır.",
      "3–4 haftaya kadar bozulmayan yüksek parlaklık sağlar.",
      "Kişiye özel renk, french ve minimal nail-art seçenekleri sunar.",
    ],
    steps: [
      "Kuru manikür ile kütikül temizliği ve tırnak yüzeyi hazırlığı",
      "İstenilen formda (badem, kare, oval) şablon veya tip uygulaması",
      "Jel/akrilik şekillendirme ve UV/LED kürleme",
      "Seçilen kalıcı oje rengi, top coat ve besleyici tırnak yağı",
    ],
    aftercare:
      "Tırnak kenarlarını düzenli olarak kütikül yağı ile nemlendirmeniz ve temizlik ürünlerinde eldiven kullanmanız kalıcılığı uzatır.",
  },
  "Hydrafacial Cilt Bakımı": {
    subtitle: "Vortex Teknolojisi ile Derin Arındırma",
    overview:
      "Hydrafacial, cildi tahriş etmeden ölü hücrelerden arındıran, siyah nokta ve sebum birikimini vakumla temizleyen ve aynı anda cilde antioksidan, peptit ve hyaluronik asit yükleyen çok aşamalı yeni nesil cilt bakımıdır.",
    benefits: [
      "Tek seansta gözle görülür gözenek sıkılaşması ve temizlik sağlar.",
      "Siyah nokta ve fazla yağı acısız şekilde uzaklaştırır.",
      "Cilde anında cam cilt (glass skin) parlaklığı ve nem kazandırır.",
    ],
    steps: [
      "Özel vortex başlığıyla nazik eksfoliasyon ve ölü deri temizliği",
      "Hassas asit solüsyonuyla gözenek içi sebum yumuşatma",
      "Vakumlu derin temizlik ve siyah nokta arındırma",
      "Antioksidan & hyaluronik asit serum infüzyonu",
    ],
    aftercare:
      "İlk 24 saat sauna, buhar banyosu ve yoğun peeling ürünlerinden kaçınmanız; güneş koruyucu kullanmanız tavsiye edilir.",
  },
  "Sir Ağda & Epilasyon": {
    subtitle: "Hassas Ciltlere Özel Pürüzsüzlük",
    overview:
      "Doğal reçine özlü, düşük ısıda eriyen kaliteli sir ağda ile yapılan uygulamamız; cildi tahriş etmeden tüyleri kökünden alır. Her misafirimiz için tek kullanımlık spatula ve hijyenik örtüler kullanılır.",
    benefits: [
      "Düzenli uygulamada tüylerin daha ince ve seyrek çıkmasına yardımcı olur.",
      "Ölü deriyi nazikçe uzaklaştırarak cildi ipeksi bir yumuşaklığa kavuşturur.",
      "Hassas bölgeler için özel yatıştırıcı formüllerle konfor sunar.",
    ],
    steps: [
      "Uygulama öncesi antiseptik cilt temizliği",
      "Bölgeye uygun sıcaklıkta doğal sir ağda uygulaması",
      "Cildi yatıştıran azulen/aloe vera bakım losyonu",
    ],
    aftercare:
      "İşlem sonrası ilk 24 saat sıcak duş, deniz/havuz ve parfümlü ürünlerden uzak durmanız önerilir.",
  },
  "Kalıcı Dudak Renklendirme": {
    subtitle: "Doğal Tonlarda Canlı & Belirgin Dudaklar",
    overview:
      "Dudak gençleştirme ve mikropigmentasyon tekniğiyle dudaklarınıza ruj sürmüş gibi değil, kendi doğal dudak renginizin en canlı ve sağlıklı tonunu kazandırırız. Asimetri görünümü dengelenir, solgunluk giderilir.",
    benefits: [
      "Gün boyu dağılmayan, doğal gül ve şeftali tonlarında taze görünüm sağlar.",
      "Dudak çerçevesini keskinleştirmeden doğal dolgunluk illüzyonu verir.",
      "Yüksek kaliteli, sertifikalı organik pigmentler kullanılır.",
    ],
    steps: [
      "Dudak şekli analizi, renk seçimi ve ön çizim onayı",
      "Konfor için lokal anestezik krem uygulaması",
      "Mikro iğne tekniğiyle katmanlı pigment yerleştirme",
      "Onarıcı dudak balsamı ve bakım bilgilendirmesi",
    ],
    aftercare:
      "İlk hafta dudaklarınızı verilen onarıcı kremle nemli tutmanız, kabuklanmaları koparmamanız ve sıcak içeceklerde dikkatli olmanız gerekir.",
  },
  "Profesyonel Makyaj": {
    subtitle: "Özel Gün & Davetler İçin Kusursuz İmza",
    overview:
      "Gelin, nişan, mezuniyet veya özel davetlerinizde yüz hatlarınızı, ten alt tonunuzu ve kıyafet stilinizi dikkate alarak size özel kalıcı makyaj tasarımı sunuyoruz. Fotoğraf ve gün ışığında doğal duran yüksek performanslı ürünler kullanılır.",
    benefits: [
      "Cilt alt tonunuza ve yüz anatominize göre kişiselleştirilmiş tasarım.",
      "Saatlerce akmayan, oksitlenmeyen ve fotoğraf flaşında parlamayan bitiş.",
      "İsteğe bağlı ipek kirpik detayı ve sabitleme spreyi desteği.",
    ],
    steps: [
      "Cilt hazırlığı, nemlendirme ve gözenek pürüzsüzleştirici baz",
      "Ten makyajı, doğal kontür ve aydınlatma",
      "Göz, kaş ve dudak tasarımı ile stil bütünlüğü",
      "Uzun süre kalıcılık sağlayan profesyonel sabitleme",
    ],
    aftercare:
      "Makyaj öncesinde cildinizin temiz ve nemli olması kalıcılığı ve pürüzsüzlüğü en üst seviyeye taşır.",
  },
  "Kaş Tasarımı & Laminasyon": {
    subtitle: "Doğal Dolgunluk & Yüz İfadesi Dengesi",
    overview:
      "Altın oran ölçümüyle yüz şeklinize en uygun kaş kavisi belirlenir; ardından besleyici keratin laminasyon ile kaş telleri yukarı doğru taranarak daha dolgun, düzenli ve kalkık bir görünüm elde edilir.",
    benefits: [
      "Bakışlara anında daha dinç, kalkık ve ifadeli bir görünüm verir.",
      "Düşük veya karışık uzayan kaş tellerini 6–8 haftaya kadar sabitler.",
      "Keratin ve vitamin desteğiyle kaş kıllarını besler.",
    ],
    steps: [
      "Yüz oranına göre kaş tasarımı ve fazla tüylerin alınması",
      "Şekillendirici losyon ile kaş tellerinin yönlendirilmesi",
      "Sabitleyici ve besleyici keratin bakım serumu",
    ],
    aftercare:
      "İlk 24 saat kaşların su ve buharla temas etmemesi, sonrasında ise düzenli kaş yağı ile beslenmesi önerilir.",
  },
};

export function getServiceDetailContent(
  name: string,
  fallbackDescription: string
): ServiceDetailContent {
  const exact = SERVICE_DETAILS_BY_NAME[name];
  if (exact) return exact;

  return {
    subtitle: "Kişiye Özel Güzellik & Bakım Uygulaması",
    overview: fallbackDescription,
    benefits: [
      "Uzman estetisyenler tarafından kişiye özel planlanır.",
      "Yüksek hijyen standartları ve kaliteli bakım ürünleri kullanılır.",
      "Konforlu ve sakin salon atmosferinde uygulanır.",
    ],
    steps: [
      "Uzman ön değerlendirme ve ihtiyaç analizi",
      "Cilt veya bölge hazırlığı",
      "Özenli uygulama ve bakım bitirişi",
    ],
    aftercare:
      "Uygulama sonrası bakım önerileri uzmanımız tarafından seans sonunda paylaşılır.",
  };
}
