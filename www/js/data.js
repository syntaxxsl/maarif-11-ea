// ========== COURSE / CAMP DATA ==========
const YT = (q) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
const MEB_TEST = 'https://ogmmateryal.eba.gov.tr/';

const SUBJECTS = [
  {
    id: 'mat', name: '11. Matematik & TYT Mat', icon: '∑',
    modules: [
      { id:'mat1', title:'Yönlü Açılar', outcome:'Açı kavramını ve yönlü açı ölçüsünü açıklar; derece-radyan dönüşümü yapar.', channels:['Eyüp B. Matematik','Mert Hoca'], test:'Trigonometri - Yönlü Açılar' },
      { id:'mat2', title:'Birim Çember', outcome:'Birim çember üzerinde sin, cos, tan değerlerini ve işaretlerini yorumlar.', channels:['Eyüp B. Matematik','Bıyıklı Matematik'], test:'Trigonometri - Birim Çember' },
      { id:'mat3', title:'Trigonometrik Fonksiyonlar', outcome:'Sin, cos, tan fonksiyonlarının grafiklerini ve periyotlarını çizer.', channels:['Eyüp B. Matematik','Tunç Kurt'], test:'Trigonometri - Fonksiyonlar' },
      { id:'mat4', title:'Trigonometri Teoremleri', outcome:'Sinüs, kosinüs ve tanjant teoremlerini kullanarak üçgen çözümler.', channels:['Eyüp B. Matematik','Mert Hoca'], test:'Trigonometri - Teoremler' },
      { id:'mat5', title:'Analitik Geometri - Nokta', outcome:'Noktanın koordinatlarını ve doğru parçası uzunluğunu hesaplar.', channels:['Eyüp B. Matematik','Tunç Kurt'], test:'Analitik Geometri - Nokta' },
      { id:'mat6', title:'Analitik Geometri - Doğru', outcome:'Doğrunun denklemini ve eğimini bulur; paralel/dik koşulları uygular.', channels:['Eyüp B. Matematik','Bıyıklı Matematik'], test:'Analitik Geometri - Doğru' },
      { id:'mat7', title:'Fonksiyonlarda Uygulamalar', outcome:'Fonksiyonun tersini, bileşkesini ve grafiğini yorumlar.', channels:['Mert Hoca','Eyüp B. Matematik'], test:'Fonksiyonlar - Uygulamalar' },
      { id:'mat8', title:'Parabol', outcome:'Parabolün tepe noktası, eksen ve grafiğini analiz eder.', channels:['Eyüp B. Matematik','Tunç Kurt'], test:'Parabol' },
      { id:'mat9', title:'Denklem ve Eşitsizlik Sistemleri', outcome:'İki bilinmeyenli denklem/eşitsizlik sistemlerini çözer.', channels:['Mert Hoca','Bıyıklı Matematik'], test:'Denklem ve Eşitsizlik Sistemleri' },
      { id:'mat10', title:'TYT Temel Matematik Kampı', outcome:'TYT sayılar, üslü-köklü, oran-orantı, problemler konularını pekiştirir.', channels:['Mert Hoca','Eyüp B. Matematik'], test:'TYT Temel Matematik' }
    ]
  },
  {
    id: 'geo', name: 'TYT-AYT Geometri', icon: '△',
    modules: [
      { id:'geo1', title:'Doğruda Açılar', outcome:'Doğru, ışın ve açı kavramlarını; komşu/ters açıları hesaplar.', channels:['Kenan Kara ile Geometri','Eyüp B.'], test:'Geometri - Doğruda Açılar' },
      { id:'geo2', title:'Üçgende Açılar', outcome:'Üçgende açı toplamını ve dış açı özelliğini uygular.', channels:['Kenan Kara ile Geometri'], test:'Geometri - Üçgende Açılar' },
      { id:'geo3', title:'Özel Üçgenler', outcome:'Dik, ikizkenar, eşkenar üçgen özelliklerini kullanır.', channels:['Kenan Kara ile Geometri','Eyüp B.'], test:'Özel Üçgenler' },
      { id:'geo4', title:'Benzerlik', outcome:'Üçgen benzerliği ve oran-orantı ile uzunluk hesaplar.', channels:['Kenan Kara ile Geometri'], test:'Benzerlik' },
      { id:'geo5', title:'Alan', outcome:'Üçgen ve dörtgen alan formüllerini uygular.', channels:['Kenan Kara ile Geometri','Eyüp B.'], test:'Alan' },
      { id:'geo6', title:'Çokgenler', outcome:'Çokgen iç/dış açı toplamlarını hesaplar.', channels:['Kenan Kara ile Geometri'], test:'Çokgenler' },
      { id:'geo7', title:'Çember ve Daire', outcome:'Çemberde açı, kiriş, teğet ve daire alan/çevre hesaplar.', channels:['Kenan Kara ile Geometri','Eyüp B.'], test:'Çember ve Daire' }
    ]
  },
  {
    id: 'edeb', name: 'Türk Dili ve Edebiyatı', icon: '✎',
    modules: [
      { id:'edeb1', title:'Edebiyat-Toplum İlişkisi ve Edebi Akımlar', outcome:'Edebi akımların (Klasisizm, Romantizm, Realizm vb.) özelliklerini ayırt eder.', channels:['Kadir Gümüş','Emek Taştan'], test:'Edebi Akımlar' },
      { id:'edeb2', title:'Hikaye (Cumhuriyet Dönemi)', outcome:'Cumhuriyet dönemi hikayeciliğini ve temsilcilerini analiz eder.', channels:['Kadir Gümüş','Rüştü Hoca'], test:'Hikaye' },
      { id:'edeb3', title:'Şiir - Tanzimat, Servetifünun, Fecriati', outcome:'Şiirde biçim ve içerik özelliklerini dönemlere göre sınıflandırır.', channels:['Kadir Gümüş','Emek Taştan'], test:'Şiir - Tanzimat/Servetifünun' },
      { id:'edeb4', title:'Şiir - Milli Edebiyat', outcome:'Milli edebiyat şiirinin temalarını ve temsilcilerini tanır.', channels:['Kadir Gümüş'], test:'Şiir - Milli Edebiyat' },
      { id:'edeb5', title:'Makale', outcome:'Makale türünün özelliklerini ve örneklerini analiz eder.', channels:['Kadir Gümüş','Emek Taştan'], test:'Makale' },
      { id:'edeb6', title:'Sohbet - Fıkra', outcome:'Sohbet ve fıkra türlerini ayırt eder, örneklerini inceler.', channels:['Kadir Gümüş'], test:'Sohbet-Fıkra' },
      { id:'edeb7', title:'Roman', outcome:'Roman türünün gelişimini ve temsilcilerini yorumlar.', channels:['Kadir Gümüş','Emek Taştan'], test:'Roman' },
      { id:'edeb8', title:'Tiyatro', outcome:'Tiyatro türlerini ve temsilcilerini tanır.', channels:['Kadir Gümüş'], test:'Tiyatro' },
      { id:'edeb9', title:'TYT Türkçe Dil Bilgisi Kampı', outcome:'TYT ses, sözcük, cümle bilgisi ve paragraf konularını pekiştirir.', channels:['Rüştü Hoca / Aker Kartal','Emek Taştan'], test:'TYT Türkçe' }
    ]
  },
  {
    id: 'tarih', name: 'Tarih', icon: '♔',
    modules: [
      { id:'tar1', title:'Değişen Dünya Dengeleri (1595-1774)', outcome:'Osmanlı siyasetini 1595-1774 döneminde analiz eder.', channels:['Soner Ardıç','Ramazan Yetgin'], test:'Osmanlı Siyaseti 1595-1774' },
      { id:'tar2', title:'Değişim Çağında Avrupa ve Osmanlı', outcome:'Avrupa\'daki değişimleri ve Osmanlı\'ya etkisini yorumlar.', channels:['Soner Ardıç','Selami Yalçın'], test:'Avrupa ve Osmanlı' },
      { id:'tar3', title:'Uluslararası İlişkilerde Denge (1774-1914)', outcome:'1774-1914 arası denge stratejilerini açıklar.', channels:['Ramazan Yetgin','Soner Ardıç'], test:'Denge Stratejisi 1774-1914' },
      { id:'tar4', title:'Devrimler Çağında Devlet-Toplum', outcome:'Devrimlerin devlet-toplum ilişkilerine etkisini analiz eder.', channels:['Selami Yalçın','Ramazan Yetgin'], test:'Devrimler Çağında Değişim' },
      { id:'tar5', title:'TYT Tarih Kampı', outcome:'TYT tarih konularını (İlk Türk Devletleri, Osmanlı, Cumhuriyet) pekiştirir.', channels:['Soner Ardıç','Ramazan Yetgin'], test:'TYT Tarih' }
    ]
  },
  {
    id: 'cog', name: 'Coğrafya', icon: '◎',
    modules: [
      { id:'cog1', title:'Biyoçeşitlilik ve Ekosistem', outcome:'Ekosistem kavramını ve biyoçeşitliliği açıklar.', channels:['Coğrafyanın Kodları (Yunus Hoca)','Bayram Meral'], test:'Biyoçeşitlilik ve Ekosistem' },
      { id:'cog2', title:'Nüfus Politikaları ve Yerleşme', outcome:'Nüfus politikalarını ve yerleşme tiplerini yorumlar.', channels:['Coğrafyanın Kodları (Yunus Hoca)'], test:'Nüfus ve Yerleşme' },
      { id:'cog3', title:'Ekonomik Faaliyetler ve Doğal Kaynaklar', outcome:'Ekonomik faaliyetleri ve doğal kaynakları analiz eder.', channels:['Bayram Meral','Coğrafyanın Kodları (Yunus Hoca)'], test:'Ekonomik Faaliyetler' },
      { id:'cog4', title:'Türkiye Ekonomisi', outcome:'Türkiye ekonomisinin yapısını ve sektörlerini açıklar.', channels:['Bayram Meral'], test:'Türkiye Ekonomisi' },
      { id:'cog5', title:'Küresel Ticaret ve Bölgeler', outcome:'Küresel ticaret ve ekonomik bölgeleri yorumlar.', channels:['Coğrafyanın Kodları (Yunus Hoca)','Bayram Meral'], test:'Küresel Ticaret' },
      { id:'cog6', title:'TYT Coğrafya Kampı', outcome:'TYT coğrafya konularını (harita, iklim, nüfus) pekiştirir.', channels:['Bayram Meral'], test:'TYT Coğrafya' }
    ]
  },
  {
    id: 'fels', name: 'Felsefe', icon: 'Φ',
    modules: [
      { id:'fels1', title:'İlk Çağ Felsefesi (MÖ 6 - MS 2)', outcome:'İlk çağ filozoflarını ve temel görüşlerini tanır.', channels:['Felsefe Atölyesi','Benim Hocam Felsefe (Can Konyalı)'], test:'İlk Çağ Felsefesi' },
      { id:'fels2', title:'Orta Çağ Felsefesi (MS 2 - 15)', outcome:'Orta çağ felsefesini ve temsilcilerini açıklar.', channels:['Felsefe Atölyesi'], test:'Orta Çağ Felsefesi' },
      { id:'fels3', title:'Rönesans Felsefesi (15-17. yy)', outcome:'Rönesans dönemi filozoflarını ve görüşlerini yorumlar.', channels:['Benim Hocam Felsefe (Can Konyalı)'], test:'Rönesans Felsefesi' },
      { id:'fels4', title:'Aydınlanma Felsefesi (18-19. yy)', outcome:'Aydınlanma filozoflarını ve temel kavramlarını tanır.', channels:['Felsefe Atölyesi'], test:'Aydınlanma Felsefesi' },
      { id:'fels5', title:'20. Yüzyıl Felsefesi', outcome:'Çağdaş felsefe akımlarını ayırt eder.', channels:['Benim Hocam Felsefe (Can Konyalı)'], test:'20. Yüzyıl Felsefesi' },
      { id:'fels6', title:'Psikoloji/Sosyoloji/Mantık Temelleri', outcome:'EA 12. sınıfa zemin hazırlayan temel kavramları öğrenir.', channels:['Felsefe Atölyesi'], test:'Psikoloji-Sosyoloji-Mantık' }
    ]
  },
  {
    id: 'din', name: 'Din Kültürü', icon: '✦',
    modules: [
      { id:'din1', title:'Dünya ve Ahiret', outcome:'Dünya-ahiret ilişkisini ve inanç esaslarını açıklar.', channels:[], test:'Dünya ve Ahiret' },
      { id:'din2', title:'Kur\'an\'a Göre Hz. Muhammed', outcome:'Hz. Muhammed\'in örnekliğini ve Kur\'an\'daki yerini yorumlar.', channels:[], test:'Hz. Muhammed' },
      { id:'din3', title:'Kur\'an\'da Kavramlar (Hidayet, İhsan, İhlas, Takva)', outcome:'Temel kavramları anlamlarıyla açıklar.', channels:[], test:'Kur\'an Kavramları' },
      { id:'din4', title:'İnançla İlgili Felsefi Yaklaşımlar', outcome:'Deizm, ateizm, agnostisizm gibi yaklaşımları ayırt eder.', channels:[], test:'Felsefi Yaklaşımlar' },
      { id:'din5', title:'Yeni Dini Hareketler', outcome:'Yeni dini hareketleri tanır ve analiz eder.', channels:[], test:'Yeni Dini Hareketler' }
    ]
  },
  {
    id: 'fen', name: 'TYT Fen (5-6 Net Mini)', icon: '⚛',
    modules: [
      { id:'fen1', title:'Biyoloji - Ekoloji', outcome:'Ekosistem ve ekoloji temel kavramlarını açıklar.', channels:[], test:'Biyoloji - Ekoloji' },
      { id:'fen2', title:'Biyoloji - Hücre', outcome:'Hücre yapısını ve organellerini tanır.', channels:[], test:'Biyoloji - Hücre' },
      { id:'fen3', title:'Biyoloji - Kalıtım', outcome:'Kalıtım temel kavramlarını ve çaprazlamaları uygular.', channels:[], test:'Biyoloji - Kalıtım' },
      { id:'fen4', title:'Kimya - Kimya Bilimi', outcome:'Kimya biliminin temel kavramlarını açıklar.', channels:[], test:'Kimya - Kimya Bilimi' },
      { id:'fen5', title:'Kimya - Madde ve Özellikleri', outcome:'Madde ve özellikleri konusunu yorumlar.', channels:[], test:'Kimya - Madde' },
      { id:'fen6', title:'Fizik - Fizik Bilimine Giriş', outcome:'Fizik bilimine giriş konularını tanır.', channels:[], test:'Fizik - Giriş' },
      { id:'fen7', title:'Fizik - Hareket ve Kuvvet', outcome:'Hareket ve kuvvet konularını uygular.', channels:[], test:'Fizik - Hareket' }
    ]
  }
];

const BOOKS = [
  { title:'Mai ve Siyah', author:'Halit Ziya Uşaklıgil' },
  { title:'Eylül', author:'Mehmet Rauf' },
  { title:'Yaban', author:'Yakup Kadri Karaosmanoğlu' },
  { title:'Dokuzuncu Hariciye Koğuşu', author:'Peyami Safa' },
  { title:'Çalıkuşu', author:'Reşat Nuri Güntekin' },
  { title:'Kiralık Konak', author:'Yakup Kadri Karaosmanoğlu' },
  { title:'Sinekli Bakkal', author:'Halide Edib Adıvar' }
];

// English word bank (starter)
const ENGLISH_SEED = [
  { word:'abandon', meaning:'terk etmek, bırakmak', synonym:'leave, quit', example:'He had to abandon his car in the snow.', category:'Akademik' },
  { word:'achieve', meaning:'başarmak, elde etmek', synonym:'accomplish, attain', example:'She worked hard to achieve her goals.', category:'Akademik' },
  { word:'analysis', meaning:'analiz, inceleme', synonym:'examination, study', example:'The analysis of the data took weeks.', category:'Akademik' },
  { word:'approach', meaning:'yaklaşım, yaklaşmak', synonym:'method, way', example:'We need a new approach to this problem.', category:'Akademik' },
  { word:'benefit', meaning:'fayda, yarar', synonym:'advantage, profit', example:'Exercise has many health benefits.', category:'Akademik' },
  { word:'challenge', meaning:'meydan okuma, zorluk', synonym:'difficulty, obstacle', example:'Learning a language is a challenge.', category:'Akademik' },
  { word:'concept', meaning:'kavram', synonym:'idea, notion', example:'The concept of freedom is complex.', category:'Akademik' },
  { word:'consequence', meaning:'sonuç, netice', synonym:'result, outcome', example:'Every action has consequences.', category:'Akademik' },
  { word:'context', meaning:'bağlam, ortam', synonym:'setting, framework', example:'Words change meaning in context.', category:'Akademik' },
  { word:'develop', meaning:'geliştirmek', synonym:'grow, advance', example:'They plan to develop new software.', category:'Akademik' },
  { word:'evidence', meaning:'kanıt, delil', synonym:'proof, data', example:'There is no evidence of wrongdoing.', category:'Akademik' },
  { word:'factor', meaning:'etken, faktör', synonym:'element, cause', example:'Price is an important factor.', category:'Akademik' },
  { word:'impact', meaning:'etki', synonym:'effect, influence', example:'The storm had a huge impact.', category:'Akademik' },
  { word:'indicate', meaning:'göstermek, işaret etmek', synonym:'show, suggest', example:'The results indicate progress.', category:'Akademik' },
  { word:'require', meaning:'gerektirmek', synonym:'need, demand', example:'This job requires patience.', category:'Akademik' },
  { word:'significant', meaning:'önemli, anlamlı', synonym:'important, notable', example:'There was a significant change.', category:'Akademik' },
  { word:'structure', meaning:'yapı, yapılandırmak', synonym:'framework, organize', example:'The structure of the essay is clear.', category:'Akademik' },
  { word:'theory', meaning:'teori', synonym:'hypothesis, model', example:'Einstein\'s theory of relativity.', category:'Akademik' },
  { word:'valid', meaning:'geçerli', synonym:'legitimate, sound', example:'A valid argument must have evidence.', category:'Akademik' },
  { word:'vary', meaning:'değişmek, farklılık göstermek', synonym:'differ, fluctuate', example:'Results may vary by region.', category:'Akademik' }
];

// 11. sınıf MEB İngilizce müfredat kelimeleri (örnek)
const ENGLISH_MEB = [
  { word:'sustainable', meaning:'sürdürülebilir', synonym:'eco-friendly, lasting', example:'Sustainable development is crucial.', category:'MEB 11' },
  { word:'environment', meaning:'çevre', synonym:'nature, surroundings', example:'We must protect the environment.', category:'MEB 11' },
  { word:'pollution', meaning:'kirlilik', synonym:'contamination', example:'Air pollution is a big problem.', category:'MEB 11' },
  { word:'innovation', meaning:'yenilik', synonym:'invention, novelty', example:'Innovation drives progress.', category:'MEB 11' },
  { word:'technology', meaning:'teknoloji', synonym:'tech, science', example:'Technology changes our lives.', category:'MEB 11' },
  { word:'communication', meaning:'iletişim', synonym:'contact, dialogue', example:'Good communication is key.', category:'MEB 11' },
  { word:'responsibility', meaning:'sorumluluk', synonym:'duty, obligation', example:'It is our responsibility.', category:'MEB 11' },
  { word:'diversity', meaning:'çeşitlilik', synonym:'variety, difference', example:'Cultural diversity enriches us.', category:'MEB 11' },
  { word:'opportunity', meaning:'fırsat', synonym:'chance, occasion', example:'This is a great opportunity.', category:'MEB 11' },
  { word:'challenge', meaning:'zorluk, meydan okuma', synonym:'difficulty', example:'Face the challenge bravely.', category:'MEB 11' }
];

// Open-ended questions for written exam simulator
const OPEN_ENDED = [
  { id:'oe1', subject:'edeb', q:'"Mai ve Siyah" romanında Servetifünun anlayışının izlerini iki örnekle açıklayınız.', key:'Servetifünun\'un bireyci ve karamsar yapısı; romanın "sanat için sanat" anlayışı; Ahmet Cemil\'in iç çatışmaları ve toplumdan kopuşu; dilde süslü ve ağır kullanım.' },
  { id:'oe2', subject:'edeb', q:'Tanzimat edebiyatının birinci ve ikinci dönemini tema ve dil bakımından karşılaştırınız.', key:'Birinci dönem: toplumsal konular, sade dil, Namık Kemal; İkinci dönem: bireysel/psikolojik konular, süslü dil, Abdülhak Hamit, Recaizade.' },
  { id:'oe3', subject:'tarih', q:'1595-1774 döneminde Osmanlı Devleti\'nin gerileme nedenlerini üç başlıkta açıklayınız.', key:'Askeri teknolojide geri kalma; ekonomik yapıda bozulma (kapitülasyonlar); yönetimde isyanlar ve merkezi otorite zayıflaması.' },
  { id:'oe4', subject:'cog', q:'Türkiye\'de iç göçün nedenlerini ve sonuçlarını birer örnekle açıklayınız.', key:'Nedenler: iş bulma, eğitim, güvenlik; Sonuçlar: kentleşme, gecekondu, altyapı sorunları, kültürel değişim.' },
  { id:'oe5', subject:'fels', q:'Rasyonalizm ile ampirizmi karşılaştırınız.', key:'Rasyonalizm: bilginin kaynağı akıl (Descartes); Ampirizm: bilginin kaynağı deney/gözlem (Locke, Hume).' },
  { id:'oe6', subject:'mat', q:'Birim çemberde 150° açısının sin, cos ve tan değerlerini bulunuz.', key:'sin150=1/2, cos150=-√3/2, tan150=-1/√3=-√3/3.' },
  { id:'oe7', subject:'din', q:'Kur\'an\'da "ihlas" kavramının anlamını ve önemini açıklayınız.', key:'Samimiyet, içtenlik; Allah\'a yönelik arınmış ibadet; riya ve gösterişten uzak olma.' }
];

const SPEAKING_TEMPLATES = [
  { title:'Edebiyat Konuşma Şablonu (2 dk)', body:'Giriş: Eserin adı, yazarı, türü ve yazıldığı dönem.\nGelişme: Ana tema, başkahramanın iç çatışması, anlatım tekniği.\nÖrnek: Eserde geçen bir sahne veya replik.\nSonuç: Eserin günümüzdeki anlamı ve kişisel değerlendirme (2-3 cümle).' },
  { title:'İngilizce Konuşma Şablonu (2 dk)', body:'Introduction: Hello, my name is... Today I will talk about...\nBody: First point with example; Second point with reason; Third point with comparison.\nConclusion: In summary... Thank you for listening.' }
];

const ERROR_REASONS = [
  'Soru kökündeki "değildir"i görmedim',
  'Trigonometride bölge işaretini unuttum',
  'Paragrafta ana fikri kaçırdım',
  'Zaman yönetimi hatası',
  'Konu eksikliği',
  'Dikkatsizlik / işlem hatası',
  'Diğer'
];

// Edebiyat Yazar-Eser-Dönem hızlı kartları (40)
const EDEBIYAT_CARDS = [
  { author:'Namık Kemal', work:'İntibah', period:'Tanzimat 1. Dönem', note:'Romantizm; bireysel özgürlük ve vatan sevgisi.' },
  { author:'Namık Kemal', work:'Vatan Yahut Silistre', period:'Tanzimat 1. Dönem', note:'Tiyatro; vatan sevgisi ve kahramanlık.' },
  { author:'Şinasi', work:'Şair Evlenmesi', period:'Tanzimat 1. Dönem', note:'İlk Türk tiyatro eseri; güldürü.' },
  { author:'Ziya Paşa', work:'Terrib-i Bend', period:'Tanzimat 1. Dönem', note:'Şiir; toplumsal eleştiri.' },
  { author:'Recaizade Mahmut Ekrem', work:'Araba Sevdası', period:'Tanzimat 2. Dönem', note:'Roman; alafranga yaşam eleştirisi.' },
  { author:'Abdülhak Hamit Tarhan', work:'Makber', period:'Tanzimat 2. Dönem', note:'Şiir; bireysel ve evrensel temalar.' },
  { author:'Samipaşazade Sezai', work:'Sergüzeşt', period:'Tanzimat 2. Dönem', note:'Roman; kölelik ve özgürlük.' },
  { author:'Ahmet Mithat Efendi', work:'Felatun Bey ile Rakım Efendi', period:'Tanzimat 2. Dönem', note:'Roman; alafranga-alaaturka çatışması.' },
  { author:'Halit Ziya Uşaklıgil', work:'Mai ve Siyah', period:'Servetifünun', note:'Roman; sanat için sanat, bireysel karamsarlık.' },
  { author:'Halit Ziya Uşaklıgil', work:'Aşk-ı Memnu', period:'Servetifünun', note:'Roman; aşk ve toplumsal değerler.' },
  { author:'Mehmet Rauf', work:'Eylül', period:'Servetifünun', note:'Roman; psikolojik analiz, aşk üçgeni.' },
  { author:'Tevfik Fikret', work:'Halük\'ün Aile Defteri', period:'Servetifünun', note:'Şiir; bireysel ve toplumsal eleştiri.' },
  { author:'Cenap Şahabettin', work:'Hac Yolunda', period:'Servetifünun', note:'Şiir; sembolizm.' },
  { author:'Hüseyin Cahit Yalçın', work:'Nadir', period:'Servetifünun', note:'Roman; bireysel karamsarlık.' },
  { author:'Ahmet Haşim', work:'Piyale', period:'Fecriati', note:'Şiir; sembolizm, izlenimcilik.' },
  { author:'Yahya Kemal Beyatlı', work:'Kendi Gök Kubbemiz', period:'Milli Edebiyat', note:'Şiir; İstanbul ve tarih.' },
  { author:'Mehmet Akif Ersoy', work:'Safahat', period:'Milli Edebiyat', note:'Şiir; toplumsal ve dini temalar.' },
  { author:'Ziya Gökalp', work:'Kızıl Elma', period:'Milli Edebiyat', note:'Şiir; milliyetçilik ve turancılık.' },
  { author:'Ömer Seyfettin', work:'Bomba', period:'Milli Edebiyat', note:'Hikaye; milli bilinç.' },
  { author:'Reşat Nuri Güntekin', work:'Çalıkuşu', period:'Milli Edebiyat', note:'Roman; Anadolu ve idealist öğretmen.' },
  { author:'Halide Edib Adıvar', work:'Sinekli Bakkal', period:'Milli Edebiyat', note:'Roman; İstanbul ve kadın kahraman.' },
  { author:'Yakup Kadri Karaosmanoğlu', work:'Yaban', period:'Milli Edebiyat', note:'Roman; köy-kent çatışması.' },
  { author:'Yakup Kadri Karaosmanoğlu', work:'Kiralık Konak', period:'Milli Edebiyat', note:'Roman; aile ve toplumsal değişim.' },
  { author:'Peyami Safa', work:'Dokuzuncu Hariciye Koğuşu', period:'Milli Edebiyat', note:'Roman; hastalık ve toplum.' },
  { author:'Peyami Safa', work:'Fatih-Harbiye', period:'Milli Edebiyat', note:'Roman; Doğu-Batı çatışması.' },
  { author:'Sait Faik Abasıyanık', work:'Lüzumsuz Adam', period:'Cumhuriyet', note:'Hikaye; sıradan insan ve doğa.' },
  { author:'Sabahattin Ali', work:'Kürk Mantolu Madonna', period:'Cumhuriyet', note:'Roman; aşk ve yalnızlık.' },
  { author:'Sabahattin Ali', work:'İçimizdeki Şeytan', period:'Cumhuriyet', note:'Roman; birey ve toplum.' },
  { author:'Orhan Kemal', work:'Bereketli Topraklar Üzerinde', period:'Cumhuriyet', note:'Roman; işçi ve köylü yaşamı.' },
  { author:'Yaşar Kemal', work:'İnce Memed', period:'Cumhuriyet', note:'Roman; eşkıya ve toplumsal adalet.' },
  { author:'Kemal Tahir', work:'Yorgun Savaşçı', period:'Cumhuriyet', note:'Roman; Kurtuluş Savaşı.' },
  { author:'Attila İlhan', work:'Aynanın İçindekiler', period:'Cumhuriyet', note:'Roman; aşk ve siyaset.' },
  { author:'Sezai Karakoç', work:'Hızırla Kırk Saat', period:'Cumhuriyet', note:'Şiir; tasavvuf ve modernizm.' },
  { author:'İsmet Özel', work:'Erbain', period:'Cumhuriyet', note:'Şiir; toplumsal ve dini temalar.' },
  { author:'Cahit Zarifoğlu', work:'Menzil', period:'Cumhuriyet', note:'Şiir; tasavvuf ve insan.' },
  { author:'Necip Fazıl Kısakürek', work:'Çile', period:'Cumhuriyet', note:'Şiir; tasavvuf ve toplum.' },
  { author:'Ahmet Hamdi Tanpınar', work:'Huzur', period:'Cumhuriyet', note:'Roman; Doğu-Batı ve zaman.' },
  { author:'Ahmet Hamdi Tanpınar', work:'Saatleri Ayarlama Enstitüsü', period:'Cumhuriyet', note:'Roman; modernleşme eleştirisi.' },
  { author:'Oğuz Atay', work:'Tutunamayanlar', period:'Cumhuriyet', note:'Roman; modernizm ve birey.' },
  { author:'Bilge Karasu', work:'Gece', period:'Cumhuriyet', note:'Roman; felsefi ve modernist.' }
];


window.Data = { SUBJECTS, BOOKS, ENGLISH_SEED, ENGLISH_MEB, OPEN_ENDED, SPEAKING_TEMPLATES, ERROR_REASONS, YT, MEB_TEST, EDEBIYAT_CARDS };
