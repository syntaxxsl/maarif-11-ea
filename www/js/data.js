// ========== COURSE / CAMP DATA ==========
const YT = (q) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
const MEB_TEST = 'https://ogmmateryal.eba.gov.tr/';

const SUBJECTS = [
  {
    id: 'mat', name: '11. Matematik & TYT Mat', icon: '\u2211',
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
    id: 'geo', name: 'TYT-AYT Geometri', icon: '\u25B3',
    modules: [
      { id:'geo1', title:'Doğruda Açılar', outcome:'Doğru, ışın ve açı kavramlarını; komşu/ters açıları hesaplar.', channels:['Kenan Kara ile Geometri','Eyüp B.'], test:'Geometri - Doğruda Açılar' },
      { id:'geo2', title:'Üçgende Açılar', outcome:'Üçgende açı toplamını ve dış açı özelliğini uygular.', channels:['Kenan Kara ile Geometri'], test:'Geometri - Üçgende Açılar' },
      { id:'geo3', title:'Özel Üçgenler', outcome:'Dik, ikizkenar, eşkenar üçgen özelliklerini kullanır.', channels:['Kenan Kara ile Geometri','Eyüp B.'], test:'Özel Üçgenler' },
      { id:'geo4', title:'Benzerlik', outcome:'Üçgen benzerliği ve oran-orantı ile uzunluk hesaplar.', channels:['Kenan Kara ile Geometri'], test:'Benzerlik' },
      { id:'geo5', title:'Alan', outcome:'Üçgen ve dörtgen alan formüllerini uygular.', channels:['Kenan Kara ile Geometri','Eyüp B.'], test:'Alan' },
      { id:'geo6', title:'Çokgenler', outcome:'Çokgen iç/dış açı toplamlarını hesaplar.', channels:['Kenan Kara ile Geometri'], test:'Çokgenler' },
      { id:'geo7', title:'Çember ve Daire', outcome:'Çemberde açı, kiriş, teğet ve daire alan/çevre hesaplar.', channels:['Kenan Kara ile Geometri','Eyüp B.'], test:'Çember ve Daire' }
    ]
  }
];

const BOOKS = [
  { title:'Mai ve Siyah', author:'Halit Ziya Uşaklıgil' },
  { title:'Eylül', author:'Mehmet Rauf' }
];

window.Data = { SUBJECTS, BOOKS, ENGLISH_SEED:[], ENGLISH_MEB:[], OPEN_ENDED:[], SPEAKING_TEMPLATES:[], ERROR_REASONS:[], YT, MEB_TEST };
window.Data.SUBJECTS = SUBJECTS;
