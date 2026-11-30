WhatsApp TFP — исходный Android-проект оболочки для TFP-сервера.

ВАЖНО:
- Это отдельное неофициальное приложение-клиент, НЕ модифицированный официальный WhatsApp.
- Оно открывает сайт https://hosting-bot-tfp.onrender.com/ внутри Android WebView.
- Профили, чаты и подарки должны реально поддерживаться сервером. APK не хранит подарки локально.
- В загруженном ZIP уже есть веб-профили и вывод инвентаря подарков в профиле (server.js).
- Если на указанном Render URL развернут другой код без этих API, сначала нужно обновить сервер файлами из архива.

Сборка:
1. Открой папку WhatsApp_TFP_Android в Android Studio.
2. Дождись синхронизации Gradle.
3. Build -> Build Bundle(s) / APK(s) -> Build APK(s).
4. APK появится в app/build/outputs/apk/debug/app-debug.apk.

Название и адрес сервера можно поменять:
- app/src/main/AndroidManifest.xml (android:label)
- app/src/main/java/com/tfp/whatsapp/MainActivity.java (APP_URL)

Для сборки нужен Android Studio с Android SDK 35 и JDK 17.
