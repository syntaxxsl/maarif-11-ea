# Maarif 11 EA — Minimalist Çalışma, Kamp ve İngilizce Mobil Uygulaması

Offline-first mobil uygulama (Capacitor.js). 11. sınıf Eşit Ağırlık (EA) öğrencisi için.

## Geliştirme

```bash
npm install
npx cap sync android
```

Web önizleme:
```bash
npx serve www
```

## APK Derleme (GitHub Actions)

Kodu GitHub'a pushlayın. `.github/workflows/build-apk.yml` otomatik olarak Android SDK kurar, debug APK derler ve Artifacts'a yükler.

Manuel derleme (Java + Android SDK gerekli):
```bash
cd android && ./gradlew assembleDebug
```

## Veri

Tüm veriler cihazda (localStorage) saklanır. Yedekleme: Uygulama içi "Yedekle" butonu → JSON dışa aktar / içe aktar.
