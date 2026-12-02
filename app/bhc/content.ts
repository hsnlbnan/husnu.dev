import { SITE, type BhcLang } from "./site";

/**
 * Sitenin bütün metinleri. Yapı dört dilde aynı; bileşenler yalnız bu
 * nesneyi okur. Almanca ve Arapça metinler ana dili konuşan birine
 * okutulmadan mağazaya bağlanmamalı.
 *
 * Metinlerdeki {email} ve {publisher} yer tutucuları render sırasında
 * site.ts içindeki değerlerle doldurulur.
 *
 * Oyun içi menü adları (ör. "Ayarlar › Gizlilik seçenekleri") oyundaki
 * etiketlerle birebir aynı olmalı.
 */

export type Block =
  | { p: string }
  | { list: string[] }
  | { links: { label: string; href: string }[] };

export type Section = { id: string; title: string; body: Block[] };

export type Content = {
  meta: { homeTitle: string; homeDescription: string; privacyTitle: string; supportTitle: string };
  nav: { home: string; privacy: string; support: string; language: string; skip: string };
  home: {
    tagline: string;
    intro: string[];
    features: { title: string; text: string }[];
    soon: string;
    stores: string[];
  };
  privacy: {
    title: string;
    updated: string;
    summaryTitle: string;
    summary: string[];
    sections: Section[];
  };
  support: {
    title: string;
    lead: string;
    emailLabel: string;
    emailHint: string;
    faqTitle: string;
    faq: { q: string; a: string[] }[];
  };
  footer: { rights: string };
};

const GOOGLE = {
  partner: "https://policies.google.com/technologies/partner-sites",
  privacy: "https://policies.google.com/privacy",
  adCenter: "https://myadcenter.google.com",
  apple: "https://www.apple.com/legal/privacy/",
  play: "https://policies.google.com/privacy",
  cloudflare: "https://www.cloudflare.com/privacypolicy/",
  kvkk: "https://www.kvkk.gov.tr",
  edpb: "https://www.edpb.europa.eu/about-edpb/about-edpb/members_en",
};

const en: Content = {
  meta: {
    homeTitle: "Big Head Coach: Soccer Manager",
    homeDescription:
      "A football manager game with big heads and big decisions. Pick the squad, haggle over transfers and make the call in the 90th minute. Plays offline, no forced ads.",
    privacyTitle: "Privacy Policy · Big Head Coach",
    supportTitle: "Support · Big Head Coach",
  },
  nav: { home: "Home", privacy: "Privacy", support: "Support", language: "Language", skip: "Skip to content" },
  home: {
    tagline: "Small club. Big heads. Your call.",
    intro: [
      "90th minute. Your striker is through on goal. Shoot or square it? Your call, gaffer.",
      "In Big Head Coach you don't watch the match. You decide it. Start at a small club with a C licence, build the squad, haggle over every transfer and make the big calls when it matters.",
    ],
    features: [
      { title: "Make the call", text: "At the key moments of every match, you choose what happens next." },
      { title: "Plays offline", text: "No connection needed to play. Take your club on the train, the plane, anywhere." },
      { title: "No forced ads", text: "Ads only appear when you choose to watch one for a reward. Never in the middle of a match." },
    ],
    soon: "Coming soon",
    stores: ["App Store", "Google Play"],
  },
  privacy: {
    title: "Privacy Policy",
    updated: "Last updated: 2 December 2026",
    summaryTitle: "The short version",
    summary: [
      "You don't need an account. We never ask for your name, email or phone number in the game.",
      "Your club, squad and progress are stored only on your phone. We don't receive them.",
      "Ads appear only when you choose to watch one. Google AdMob, our ad provider, processes some device data to show them.",
      "In the EU, UK and Switzerland you are asked for consent first. On iPhone you decide whether apps may track you.",
      "We don't sell your data, and the game has no analytics or tracking of its own.",
    ],
    sections: [
      {
        id: "who",
        title: "1. Who we are",
        body: [
          { p: "Big Head Coach (\"the game\") is published by {publisher} (\"we\", \"us\"). We are the data controller for the game and this website." },
          { p: "For any privacy question or request, write to {email}." },
        ],
      },
      {
        id: "device",
        title: "2. Data stored on your device",
        body: [
          { p: "The game saves your progress (club, players, matches, finances, items) and your settings (sound, language, vibration) in the game's private storage on your phone." },
          {
            list: [
              "This data never leaves your device through the game and we cannot see it.",
              "It is deleted when you delete the game.",
              "Your phone's own backup (iCloud or Google) may include it, under Apple's or Google's terms.",
            ],
          },
        ],
      },
      {
        id: "ads",
        title: "3. Advertising (Google AdMob)",
        body: [
          { p: "The game shows rewarded video ads only after you tap a button offering a reward. There are no banner ads and no ads that open by themselves." },
          { p: "When the game requests an ad, Google's AdMob service collects and processes:" },
          {
            list: [
              "your IP address, from which an approximate location is derived;",
              "device and advertising identifiers (the Android advertising ID, or on iPhone the IDFA only if you allow tracking);",
              "interactions with ads (views, taps) and basic app activity;",
              "diagnostic data such as crash logs and performance information.",
            ],
          },
          { p: "Google uses this data to deliver and measure ads, prevent fraud and abuse, and, only if you allow it, to show personalised ads. Google acts under its own privacy policy:" },
          {
            links: [
              { label: "How Google uses information from apps that use its services", href: GOOGLE.partner },
              { label: "Google Privacy Policy", href: GOOGLE.privacy },
              { label: "My Ad Center (control personalised ads)", href: GOOGLE.adCenter },
            ],
          },
        ],
      },
      {
        id: "choices",
        title: "4. Your choices about ads",
        body: [
          {
            list: [
              "EU, UK and Switzerland: before any ad is requested, the game shows Google's consent form. You can change your answer at any time in Settings › Privacy options.",
              "iPhone and iPad: the system asks whether the game may track you. If you choose \"Ask App Not to Track\", your advertising identifier is not shared. You can change this in iOS Settings › Privacy & Security › Tracking.",
              "Android: you can reset or delete your advertising ID in your phone's Settings › Privacy › Ads (the exact menu depends on your phone).",
              "You can always play without watching ads.",
            ],
          },
        ],
      },
      {
        id: "purchases",
        title: "5. In-app purchases",
        body: [
          { p: "If you buy something in the game, the payment is handled entirely by the App Store or Google Play. We never see your card or account details. We only receive confirmation that the purchase was successful so we can deliver the item. Apple and Google process your payment data under their own privacy policies." },
        ],
      },
      {
        id: "not",
        title: "6. What we don't do",
        body: [
          {
            list: [
              "We don't ask for an account, contacts, photos, microphone, camera or precise location.",
              "We don't sell or rent personal data.",
              "We don't use analytics or tracking tools of our own in the game.",
            ],
          },
          { p: "If we ever add a new service that processes personal data (for example crash reporting or cloud saves), we will update this policy before it goes live." },
        ],
      },
      {
        id: "children",
        title: "7. Children",
        body: [
          { p: "The game is not directed at children under 13, or under the minimum age for digital consent in your country. We don't knowingly collect personal data from children. If you believe a child has given us personal data, contact us and we will help remove it." },
        ],
      },
      {
        id: "transfers",
        title: "8. International transfers and retention",
        body: [
          { p: "Google may process ad data in countries other than yours, including the United States, using the safeguards described in its privacy policy. Data on your device is kept until you delete the game. Google keeps ad data for the periods set out in its own policy." },
        ],
      },
      {
        id: "rights",
        title: "9. Your rights",
        body: [
          { p: "Depending on where you live (for example under the EU/UK GDPR or Turkey's Law No. 6698 on the Protection of Personal Data, KVKK), you have the right to ask what data is processed about you, to have it corrected or deleted, to object to processing, to withdraw consent at any time and to complain to a data protection authority." },
          { p: "Because we don't keep personal data on our own servers, most requests relate to Google's processing. Write to {email} and we will answer within 30 days and help you reach the right place." },
          {
            links: [
              { label: "Turkey: Personal Data Protection Authority (KVKK)", href: GOOGLE.kvkk },
              { label: "EU: list of national data protection authorities", href: GOOGLE.edpb },
            ],
          },
        ],
      },
      {
        id: "website",
        title: "10. This website",
        body: [
          { p: "This website uses no cookies and no analytics. It runs on our own server behind Cloudflare; Cloudflare and our server process standard request logs, including IP addresses, to deliver the site and keep it secure." },
        ],
      },
      {
        id: "changes",
        title: "11. Changes to this policy",
        body: [
          { p: "We will post any change on this page and update the date at the top. If a change is significant, we will also mention it in the game or in the store release notes." },
        ],
      },
    ],
  },
  support: {
    title: "Support",
    lead: "Found a bug, lost something or have an idea? Write to us. We read every message.",
    emailLabel: "Email us",
    emailHint: "Please include your phone model, its system version and a short description of what happened. A screenshot helps a lot.",
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "Do I need an internet connection?",
        a: ["No. You can play the whole game offline. You only need a connection to watch a rewarded ad or to make a purchase."],
      },
      {
        q: "Will I see ads I didn't choose?",
        a: ["No. An ad only plays after you tap a button that offers a reward. There are no banners and nothing interrupts a match."],
      },
      {
        q: "Can I move my progress to a new phone?",
        a: [
          "Your progress is stored only on your phone, and we cannot see, restore or transfer it.",
          "A full backup and restore of your phone (iCloud or Google) may carry it over, depending on your phone and its settings.",
        ],
      },
      {
        q: "How do I delete my data?",
        a: [
          "Delete the game from your phone. This removes everything the game stored.",
          "For ad data held by Google, use My Ad Center or reset your advertising ID in your phone's settings. See our Privacy Policy for details.",
        ],
      },
      {
        q: "Something I bought didn't arrive.",
        a: ["Purchases are handled by the App Store or Google Play. Email us with the order number from your purchase receipt and we will sort it out."],
      },
      {
        q: "How do I change my ad privacy choices?",
        a: [
          "EU, UK and Switzerland: in the game, open Settings › Privacy options.",
          "iPhone: iOS Settings › Privacy & Security › Tracking.",
        ],
      },
    ],
  },
  footer: { rights: "All rights reserved." },
};

const tr: Content = {
  meta: {
    homeTitle: "Big Head Coach Futbol Menajeri",
    homeDescription:
      "Koca kafalar, büyük kararlar. Kadronu kur, transfer pazarlığına otur, 90. dakikada kararı sen ver. İnternetsiz oynanır, zorla reklam yok.",
    privacyTitle: "Gizlilik Politikası · Big Head Coach",
    supportTitle: "Destek · Big Head Coach",
  },
  nav: { home: "Ana sayfa", privacy: "Gizlilik", support: "Destek", language: "Dil", skip: "İçeriğe geç" },
  home: {
    tagline: "Küçük kulüp. Koca kafalar. Karar senin.",
    intro: [
      "90. dakika. Forvetin kaleciyle karşı karşıya. Şut mu, pas mı? Karar senin, hocam.",
      "Big Head Coach'ta maçı izlemezsin, yönetirsin. Küçük bir kulüpte C lisansla başla, kadronu kur, her transferde pazarlık yap ve kritik anlarda kararı sen ver.",
    ],
    features: [
      { title: "Karar senin", text: "Her maçın kilit anlarında ne olacağını sen seçersin." },
      { title: "İnternetsiz oynanır", text: "Oynamak için bağlantı gerekmez. Trende, uçakta, her yerde." },
      { title: "Zorla reklam yok", text: "Reklam yalnız sen ödül için izlemeyi seçtiğinde çıkar. Maçın ortasında asla." },
    ],
    soon: "Çok yakında",
    stores: ["App Store", "Google Play"],
  },
  privacy: {
    title: "Gizlilik Politikası",
    updated: "Son güncelleme: 2 Aralık 2026",
    summaryTitle: "Kısaca",
    summary: [
      "Hesap açman gerekmez. Oyunda adını, e-postanı ya da telefon numaranı hiçbir zaman istemeyiz.",
      "Kulübün, kadron ve ilerlemen yalnız telefonunda saklanır. Bize gelmez.",
      "Reklam yalnız sen izlemeyi seçtiğinde çıkar. Reklamları gösterebilmek için reklam sağlayıcımız Google AdMob bazı cihaz verilerini işler.",
      "Avrupa Birliği, Birleşik Krallık ve İsviçre'de önce iznin istenir. iPhone'da uygulamaların seni izleyip izleyemeyeceğine sen karar verirsin.",
      "Verilerini satmayız; oyunun kendine ait bir analiz ya da izleme aracı yoktur.",
    ],
    sections: [
      {
        id: "who",
        title: "1. Biz kimiz",
        body: [
          { p: "Big Head Coach'u (\"oyun\") {publisher} (\"biz\") yayımlar. Oyun ve bu internet sitesi için veri sorumlusu biziz." },
          { p: "Gizlilikle ilgili her soru ve talebin için {email} adresine yazabilirsin." },
        ],
      },
      {
        id: "device",
        title: "2. Cihazında saklanan veriler",
        body: [
          { p: "Oyun ilerlemeni (kulüp, oyuncular, maçlar, finans, eşyalar) ve ayarlarını (ses, dil, titreşim) telefonunda oyuna ayrılmış özel alanda saklar." },
          {
            list: [
              "Bu veriler oyun aracılığıyla cihazından hiçbir yere gönderilmez; biz göremeyiz.",
              "Oyunu sildiğinde silinir.",
              "Telefonunun kendi yedeği (iCloud ya da Google) bu verileri Apple'ın ya da Google'ın koşullarıyla içerebilir.",
            ],
          },
        ],
      },
      {
        id: "ads",
        title: "3. Reklamlar (Google AdMob)",
        body: [
          { p: "Oyun yalnız ödüllü video reklam gösterir; reklam ancak sen ödül sunan bir düğmeye dokunduktan sonra açılır. Afiş reklam ya da kendiliğinden açılan reklam yoktur." },
          { p: "Oyun bir reklam istediğinde Google'ın AdMob hizmeti şu verileri toplar ve işler:" },
          {
            list: [
              "IP adresin ve bundan çıkarılan yaklaşık konum;",
              "cihaz ve reklam kimlikleri (Android reklam kimliği; iPhone'da IDFA, yalnız izlemeye izin verirsen);",
              "reklamlarla etkileşimler (görüntüleme, dokunma) ve temel uygulama etkinliği;",
              "çökme kayıtları ve performans bilgisi gibi tanılama verileri.",
            ],
          },
          { p: "Google bu verileri reklamları göstermek ve ölçmek, sahtekârlığı ve kötüye kullanımı önlemek ve yalnız izin verirsen kişiselleştirilmiş reklam göstermek için kullanır. Google bu işlemleri kendi gizlilik politikasına göre yapar:" },
          {
            links: [
              { label: "Google, hizmetlerini kullanan uygulamalardan gelen bilgileri nasıl kullanır", href: GOOGLE.partner },
              { label: "Google Gizlilik Politikası", href: GOOGLE.privacy },
              { label: "Reklam Merkezim (kişiselleştirilmiş reklam ayarları)", href: GOOGLE.adCenter },
            ],
          },
        ],
      },
      {
        id: "choices",
        title: "4. Reklamlarla ilgili seçimlerin",
        body: [
          {
            list: [
              "Avrupa Birliği, Birleşik Krallık ve İsviçre: oyun herhangi bir reklam istemeden önce Google'ın izin formunu gösterir. Cevabını istediğin zaman oyunda Ayarlar › Gizlilik seçenekleri bölümünden değiştirebilirsin.",
              "iPhone ve iPad: sistem, oyunun seni izleyip izleyemeyeceğini sorar. \"Uygulamaya İzlememesini Sor\" seçersen reklam kimliğin paylaşılmaz. Bunu iOS Ayarlar › Gizlilik ve Güvenlik › İzleme bölümünden değiştirebilirsin.",
              "Android: reklam kimliğini telefonunun Ayarlar › Gizlilik › Reklamlar bölümünden sıfırlayabilir ya da silebilirsin (menü adı telefona göre değişebilir).",
              "Reklam izlemeden de oynayabilirsin.",
            ],
          },
        ],
      },
      {
        id: "purchases",
        title: "5. Uygulama içi satın alımlar",
        body: [
          { p: "Oyunda bir şey satın alırsan ödemeyi tamamen App Store ya da Google Play yapar. Kart ve hesap bilgilerini hiçbir zaman görmeyiz. Yalnız satın almanın başarılı olduğu bilgisini alırız ki ürünü teslim edebilelim. Apple ve Google ödeme verilerini kendi gizlilik politikalarına göre işler." },
        ],
      },
      {
        id: "not",
        title: "6. Yapmadıklarımız",
        body: [
          {
            list: [
              "Hesap, rehber, fotoğraf, mikrofon, kamera ya da hassas konum izni istemeyiz.",
              "Kişisel verileri satmaz, kiralamayız.",
              "Oyunda kendimize ait analiz ya da izleme aracı kullanmayız.",
            ],
          },
          { p: "Kişisel veri işleyen yeni bir hizmet eklersek (ör. çökme raporlama ya da bulut kayıt), bu politikayı hizmet devreye girmeden önce güncelleriz." },
        ],
      },
      {
        id: "children",
        title: "7. Çocuklar",
        body: [
          { p: "Oyun 13 yaşından küçük çocuklara ya da ülkendeki dijital rıza yaşının altındakilere yönelik değildir. Çocuklardan bilerek kişisel veri toplamayız. Bir çocuğun bize kişisel veri verdiğini düşünüyorsan bize yaz; silinmesine yardım ederiz." },
        ],
      },
      {
        id: "transfers",
        title: "8. Yurt dışına aktarım ve saklama süresi",
        body: [
          { p: "Google reklam verilerini, Amerika Birleşik Devletleri dahil başka ülkelerde, kendi gizlilik politikasında açıklanan güvencelerle işleyebilir. Cihazındaki veriler oyunu silene kadar saklanır. Google reklam verilerini kendi politikasındaki süreler boyunca saklar." },
        ],
      },
      {
        id: "rights",
        title: "9. Hakların",
        body: [
          { p: "Yaşadığın yere göre (ör. 6698 sayılı Kişisel Verilerin Korunması Kanunu, KVKK ya da AB/Birleşik Krallık GDPR kapsamında) hakkında hangi verilerin işlendiğini öğrenme, düzeltilmesini ya da silinmesini isteme, işlemeye itiraz etme, verdiğin izni istediğin zaman geri alma ve veri koruma otoritesine şikâyette bulunma hakkın vardır." },
          { p: "Kendi sunucularımızda kişisel veri tutmadığımız için taleplerin çoğu Google'ın yaptığı işlemlerle ilgilidir. {email} adresine yaz; 30 gün içinde cevap verir, doğru yere ulaşmana yardım ederiz." },
          {
            links: [
              { label: "Kişisel Verileri Koruma Kurumu (KVKK)", href: GOOGLE.kvkk },
              { label: "AB: ulusal veri koruma otoritelerinin listesi", href: GOOGLE.edpb },
            ],
          },
        ],
      },
      {
        id: "website",
        title: "10. Bu internet sitesi",
        body: [
          { p: "Bu site çerez ya da analiz aracı kullanmaz. Site, Cloudflare arkasındaki kendi sunucumuzda çalışır; Cloudflare ve sunucumuz, siteyi sunmak ve güvenliğini sağlamak için IP adresleri dahil standart istek kayıtlarını işler." },
        ],
      },
      {
        id: "changes",
        title: "11. Bu politikadaki değişiklikler",
        body: [
          { p: "Her değişikliği bu sayfada yayımlar ve en üstteki tarihi güncelleriz. Önemli bir değişiklik olursa bunu oyunda ya da mağazadaki sürüm notlarında da belirtiriz." },
        ],
      },
    ],
  },
  support: {
    title: "Destek",
    lead: "Bir hata mı buldun, bir şey mi kayboldu, aklında bir fikir mi var? Bize yaz. Her mesajı okuyoruz.",
    emailLabel: "E-posta gönder",
    emailHint: "Lütfen telefonunun modelini, sistem sürümünü ve ne olduğunu kısaca yaz. Bir ekran görüntüsü çok işe yarar.",
    faqTitle: "Sık sorulan sorular",
    faq: [
      {
        q: "İnternet bağlantısı gerekiyor mu?",
        a: ["Hayır. Oyunun tamamını internetsiz oynayabilirsin. Bağlantı yalnız ödüllü reklam izlemek ya da satın alma yapmak için gerekir."],
      },
      {
        q: "Seçmediğim reklamlar çıkacak mı?",
        a: ["Hayır. Reklam yalnız ödül sunan bir düğmeye dokunduğunda açılır. Afiş reklam yok; hiçbir şey maçı bölmez."],
      },
      {
        q: "İlerlememi yeni telefona taşıyabilir miyim?",
        a: [
          "İlerlemen yalnız telefonunda saklanır; biz göremez, geri yükleyemez ya da taşıyamayız.",
          "Telefonunun tam yedeğini alıp yeni telefona geri yüklemek (iCloud ya da Google), telefonuna ve ayarlarına bağlı olarak ilerlemeni de taşıyabilir.",
        ],
      },
      {
        q: "Verilerimi nasıl silerim?",
        a: [
          "Oyunu telefonundan sil. Oyunun sakladığı her şey silinir.",
          "Google'ın tuttuğu reklam verileri için Reklam Merkezim'i kullanabilir ya da telefonunun ayarlarından reklam kimliğini sıfırlayabilirsin. Ayrıntılar Gizlilik Politikası'nda.",
        ],
      },
      {
        q: "Satın aldığım ürün gelmedi.",
        a: ["Satın almaları App Store ya da Google Play yönetir. Satın alma makbuzundaki sipariş numarasıyla bize yaz, çözelim."],
      },
      {
        q: "Reklam gizlilik tercihlerimi nasıl değiştiririm?",
        a: [
          "Avrupa Birliği, Birleşik Krallık ve İsviçre: oyunda Ayarlar › Gizlilik seçenekleri.",
          "iPhone: iOS Ayarlar › Gizlilik ve Güvenlik › İzleme.",
        ],
      },
    ],
  },
  footer: { rights: "Tüm hakları saklıdır." },
};

const de: Content = {
  meta: {
    homeTitle: "Big Head Coach: Fußballmanager",
    homeDescription:
      "Große Köpfe, große Entscheidungen. Stell den Kader auf, verhandle Transfers und triff in der 90. Minute die Entscheidung. Offline spielbar, ohne Zwangswerbung.",
    privacyTitle: "Datenschutzerklärung · Big Head Coach",
    supportTitle: "Support · Big Head Coach",
  },
  nav: { home: "Start", privacy: "Datenschutz", support: "Support", language: "Sprache", skip: "Zum Inhalt" },
  home: {
    tagline: "Kleiner Klub. Große Köpfe. Deine Entscheidung.",
    intro: [
      "90. Minute. Dein Stürmer steht frei vor dem Tor. Schuss oder Querpass? Du entscheidest, Trainer.",
      "In Big Head Coach schaust du nicht zu. Du entscheidest das Spiel. Starte mit der C-Lizenz bei einem kleinen Verein, stell den Kader zusammen, verhandle jeden Transfer und triff die Entscheidung, wenn es zählt.",
    ],
    features: [
      { title: "Du entscheidest", text: "In den Schlüsselmomenten jedes Spiels wählst du, was passiert." },
      { title: "Offline spielbar", text: "Zum Spielen brauchst du keine Verbindung. Im Zug, im Flugzeug, überall." },
      { title: "Keine Zwangswerbung", text: "Werbung erscheint nur, wenn du sie für eine Belohnung ansehen willst. Nie mitten im Spiel." },
    ],
    soon: "Demnächst",
    stores: ["App Store", "Google Play"],
  },
  privacy: {
    title: "Datenschutzerklärung",
    updated: "Zuletzt aktualisiert: 2. Dezember 2026",
    summaryTitle: "Das Wichtigste in Kürze",
    summary: [
      "Du brauchst kein Konto. Im Spiel fragen wir nie nach Namen, E-Mail-Adresse oder Telefonnummer.",
      "Dein Verein, dein Kader und dein Fortschritt werden nur auf deinem Gerät gespeichert. Wir erhalten sie nicht.",
      "Werbung erscheint nur, wenn du sie ansehen möchtest. Unser Werbepartner Google AdMob verarbeitet dafür einige Gerätedaten.",
      "In der EU, im Vereinigten Königreich und in der Schweiz wirst du vorher um Einwilligung gebeten. Auf dem iPhone entscheidest du, ob Apps dich tracken dürfen.",
      "Wir verkaufen deine Daten nicht, und das Spiel nutzt keine eigenen Analyse- oder Tracking-Werkzeuge.",
    ],
    sections: [
      {
        id: "who",
        title: "1. Wer wir sind",
        body: [
          { p: "Big Head Coach (\"das Spiel\") wird von {publisher} (\"wir\") veröffentlicht. Wir sind Verantwortliche für das Spiel und diese Website." },
          { p: "Für alle Fragen und Anfragen zum Datenschutz schreib uns an {email}." },
        ],
      },
      {
        id: "device",
        title: "2. Daten auf deinem Gerät",
        body: [
          { p: "Das Spiel speichert deinen Fortschritt (Verein, Spieler, Spiele, Finanzen, Gegenstände) und deine Einstellungen (Ton, Sprache, Vibration) im privaten Speicherbereich des Spiels auf deinem Gerät." },
          {
            list: [
              "Diese Daten verlassen dein Gerät nicht über das Spiel, und wir können sie nicht sehen.",
              "Sie werden gelöscht, wenn du das Spiel löschst.",
              "Die Gerätesicherung (iCloud oder Google) kann sie nach den Bedingungen von Apple oder Google enthalten.",
            ],
          },
        ],
      },
      {
        id: "ads",
        title: "3. Werbung (Google AdMob)",
        body: [
          { p: "Das Spiel zeigt ausschließlich Video-Werbung mit Belohnung, und nur nachdem du auf eine Schaltfläche mit Belohnungsangebot getippt hast. Es gibt keine Banner und keine Werbung, die sich von selbst öffnet." },
          { p: "Wenn das Spiel eine Anzeige anfordert, erhebt und verarbeitet der Dienst AdMob von Google:" },
          {
            list: [
              "deine IP-Adresse, aus der ein ungefährer Standort abgeleitet wird;",
              "Geräte- und Werbekennungen (die Android-Werbe-ID bzw. auf dem iPhone die IDFA nur, wenn du Tracking erlaubst);",
              "Interaktionen mit Anzeigen (Aufrufe, Tipps) und grundlegende App-Aktivität;",
              "Diagnosedaten wie Absturzberichte und Leistungsinformationen.",
            ],
          },
          { p: "Google nutzt diese Daten, um Anzeigen auszuliefern und zu messen, Betrug und Missbrauch zu verhindern und, nur mit deiner Einwilligung, personalisierte Anzeigen zu zeigen. Google handelt dabei nach seiner eigenen Datenschutzerklärung:" },
          {
            links: [
              { label: "Wie Google Daten aus Apps nutzt, die Google-Dienste verwenden", href: GOOGLE.partner },
              { label: "Datenschutzerklärung von Google", href: GOOGLE.privacy },
              { label: "Mein Werbecenter (personalisierte Werbung steuern)", href: GOOGLE.adCenter },
            ],
          },
        ],
      },
      {
        id: "choices",
        title: "4. Deine Wahlmöglichkeiten bei Werbung",
        body: [
          {
            list: [
              "EU, Vereinigtes Königreich und Schweiz: Bevor eine Anzeige angefordert wird, zeigt das Spiel das Einwilligungsformular von Google. Du kannst deine Auswahl jederzeit im Spiel unter Einstellungen › Datenschutzoptionen ändern.",
              "iPhone und iPad: Das System fragt, ob das Spiel dich tracken darf. Wählst du \"App bitten, kein Tracking durchzuführen\", wird deine Werbekennung nicht weitergegeben. Du kannst das unter iOS-Einstellungen › Datenschutz & Sicherheit › Tracking ändern.",
              "Android: Du kannst deine Werbe-ID in den Einstellungen deines Geräts unter Datenschutz › Werbung zurücksetzen oder löschen (die genaue Bezeichnung hängt vom Gerät ab).",
              "Du kannst jederzeit spielen, ohne Werbung anzusehen.",
            ],
          },
        ],
      },
      {
        id: "purchases",
        title: "5. In-App-Käufe",
        body: [
          { p: "Wenn du im Spiel etwas kaufst, wickeln der App Store oder Google Play die Zahlung vollständig ab. Wir sehen deine Karten- oder Kontodaten nie. Wir erhalten nur die Bestätigung, dass der Kauf erfolgreich war, damit wir den Artikel liefern können. Apple und Google verarbeiten deine Zahlungsdaten nach ihren eigenen Datenschutzerklärungen." },
        ],
      },
      {
        id: "not",
        title: "6. Was wir nicht tun",
        body: [
          {
            list: [
              "Wir verlangen kein Konto und keinen Zugriff auf Kontakte, Fotos, Mikrofon, Kamera oder genauen Standort.",
              "Wir verkaufen oder vermieten keine personenbezogenen Daten.",
              "Wir verwenden im Spiel keine eigenen Analyse- oder Tracking-Werkzeuge.",
            ],
          },
          { p: "Sollten wir einen neuen Dienst hinzufügen, der personenbezogene Daten verarbeitet (zum Beispiel Absturzberichte oder Cloud-Speicherstände), aktualisieren wir diese Erklärung, bevor er aktiv wird." },
        ],
      },
      {
        id: "children",
        title: "7. Kinder",
        body: [
          { p: "Das Spiel richtet sich nicht an Kinder unter 13 Jahren bzw. unter dem in deinem Land geltenden Mindestalter für die digitale Einwilligung (in Deutschland 16 Jahre). Wir erheben nicht wissentlich personenbezogene Daten von Kindern. Wenn du glaubst, dass ein Kind uns Daten übermittelt hat, melde dich bei uns; wir helfen bei der Löschung." },
        ],
      },
      {
        id: "transfers",
        title: "8. Übermittlung in Drittländer und Speicherdauer",
        body: [
          { p: "Google kann Werbedaten in anderen Ländern verarbeiten, auch in den Vereinigten Staaten, mit den in seiner Datenschutzerklärung beschriebenen Garantien. Daten auf deinem Gerät bleiben gespeichert, bis du das Spiel löschst. Google speichert Werbedaten für die in seiner eigenen Erklärung genannten Zeiträume." },
        ],
      },
      {
        id: "rights",
        title: "9. Deine Rechte",
        body: [
          { p: "Nach der DSGVO hast du das Recht auf Auskunft, Berichtigung und Löschung, auf Widerspruch gegen die Verarbeitung, auf jederzeitigen Widerruf deiner Einwilligung sowie das Recht auf Beschwerde bei einer Datenschutzaufsichtsbehörde." },
          { p: "Da wir auf eigenen Servern keine personenbezogenen Daten speichern, betreffen die meisten Anfragen die Verarbeitung durch Google. Schreib an {email}; wir antworten innerhalb von 30 Tagen und helfen dir, die richtige Stelle zu erreichen." },
          {
            links: [{ label: "EU: Liste der nationalen Datenschutzbehörden", href: GOOGLE.edpb }],
          },
        ],
      },
      {
        id: "website",
        title: "10. Diese Website",
        body: [
          { p: "Diese Website verwendet keine Cookies und keine Analysewerkzeuge. Sie läuft auf unserem eigenen Server hinter Cloudflare; Cloudflare und unser Server verarbeiten übliche Anfrage-Logs einschließlich IP-Adressen, um die Website bereitzustellen und abzusichern." },
        ],
      },
      {
        id: "changes",
        title: "11. Änderungen dieser Erklärung",
        body: [
          { p: "Änderungen veröffentlichen wir auf dieser Seite und aktualisieren das Datum oben. Bei wesentlichen Änderungen weisen wir zusätzlich im Spiel oder in den Versionshinweisen im Store darauf hin." },
        ],
      },
    ],
  },
  support: {
    title: "Support",
    lead: "Einen Fehler gefunden, etwas verloren oder eine Idee? Schreib uns. Wir lesen jede Nachricht.",
    emailLabel: "E-Mail schreiben",
    emailHint: "Bitte nenne dein Gerätemodell, die Systemversion und beschreibe kurz, was passiert ist. Ein Screenshot hilft sehr.",
    faqTitle: "Häufige Fragen",
    faq: [
      {
        q: "Brauche ich eine Internetverbindung?",
        a: ["Nein. Du kannst das ganze Spiel offline spielen. Eine Verbindung brauchst du nur, um eine Werbung mit Belohnung anzusehen oder etwas zu kaufen."],
      },
      {
        q: "Sehe ich Werbung, die ich nicht gewählt habe?",
        a: ["Nein. Werbung startet nur, nachdem du auf eine Schaltfläche mit Belohnung getippt hast. Es gibt keine Banner, und nichts unterbricht ein Spiel."],
      },
      {
        q: "Kann ich meinen Fortschritt auf ein neues Gerät übertragen?",
        a: [
          "Dein Fortschritt wird nur auf deinem Gerät gespeichert. Wir können ihn weder sehen noch wiederherstellen oder übertragen.",
          "Eine vollständige Sicherung und Wiederherstellung deines Geräts (iCloud oder Google) kann ihn je nach Gerät und Einstellungen mitnehmen.",
        ],
      },
      {
        q: "Wie lösche ich meine Daten?",
        a: [
          "Lösche das Spiel von deinem Gerät. Damit wird alles entfernt, was das Spiel gespeichert hat.",
          "Für Werbedaten bei Google nutze Mein Werbecenter oder setze die Werbe-ID in den Geräteeinstellungen zurück. Details in unserer Datenschutzerklärung.",
        ],
      },
      {
        q: "Ein Kauf ist nicht angekommen.",
        a: ["Käufe werden vom App Store oder von Google Play abgewickelt. Schreib uns mit der Bestellnummer aus deinem Kaufbeleg, und wir kümmern uns darum."],
      },
      {
        q: "Wie ändere ich meine Datenschutzeinstellungen für Werbung?",
        a: [
          "EU, Vereinigtes Königreich und Schweiz: im Spiel unter Einstellungen › Datenschutzoptionen.",
          "iPhone: iOS-Einstellungen › Datenschutz & Sicherheit › Tracking.",
        ],
      },
    ],
  },
  footer: { rights: "Alle Rechte vorbehalten." },
};

const ar: Content = {
  meta: {
    homeTitle: "Big Head Coach: مدرب كرة القدم",
    homeDescription:
      "رؤوس كبيرة وقرارات كبيرة. اختر التشكيلة، فاوض على الانتقالات، واتخذ القرار في الدقيقة 90. تلعب بدون نت وبدون إعلانات إجبارية.",
    privacyTitle: "سياسة الخصوصية · Big Head Coach",
    supportTitle: "الدعم · Big Head Coach",
  },
  nav: { home: "الرئيسية", privacy: "الخصوصية", support: "الدعم", language: "اللغة", skip: "انتقل إلى المحتوى" },
  home: {
    tagline: "نادٍ صغير. رؤوس كبيرة. القرار لك.",
    intro: [
      "الدقيقة 90. مهاجمك أمام المرمى. يسدد أم يمرر؟ القرار لك يا كوتش.",
      "في Big Head Coach أنت لا تشاهد المباراة، أنت تحسمها. ابدأ في نادٍ صغير برخصة C، كوّن التشكيلة، فاوض على كل صفقة، واتخذ القرار في اللحظات الحاسمة.",
    ],
    features: [
      { title: "القرار لك", text: "في اللحظات الحاسمة من كل مباراة، أنت تختار ما سيحدث." },
      { title: "تلعب بدون نت", text: "لا تحتاج إلى اتصال لتلعب. في القطار أو الطائرة أو في أي مكان." },
      { title: "بدون إعلانات إجبارية", text: "لا يظهر الإعلان إلا عندما تختار مشاهدته مقابل مكافأة. وأبداً ليس في منتصف المباراة." },
    ],
    soon: "قريباً",
    stores: ["App Store", "Google Play"],
  },
  privacy: {
    title: "سياسة الخصوصية",
    updated: "آخر تحديث: 2 ديسمبر 2026",
    summaryTitle: "باختصار",
    summary: [
      "لا تحتاج إلى حساب. لا نطلب منك في اللعبة اسمك أو بريدك الإلكتروني أو رقم هاتفك أبداً.",
      "يُحفظ ناديك وتشكيلتك وتقدّمك على هاتفك فقط، ولا يصلنا منها شيء.",
      "لا يظهر الإعلان إلا عندما تختار مشاهدته. يعالج مزوّد الإعلانات Google AdMob بعض بيانات الجهاز لعرض الإعلانات.",
      "في الاتحاد الأوروبي والمملكة المتحدة وسويسرا تُطلب موافقتك أولاً. وعلى iPhone أنت من يقرر ما إذا كان مسموحاً للتطبيقات بتتبعك.",
      "لا نبيع بياناتك، وليس في اللعبة أي أداة تحليل أو تتبع خاصة بنا.",
    ],
    sections: [
      {
        id: "who",
        title: "1. من نحن",
        body: [
          { p: "تنشر {publisher} (\"نحن\") لعبة Big Head Coach (\"اللعبة\"). نحن المسؤولون عن البيانات في اللعبة وفي هذا الموقع." },
          { p: "لأي سؤال أو طلب يتعلق بالخصوصية، راسلنا على {email}." },
        ],
      },
      {
        id: "device",
        title: "2. البيانات المحفوظة على جهازك",
        body: [
          { p: "تحفظ اللعبة تقدّمك (النادي واللاعبين والمباريات والمالية والعناصر) وإعداداتك (الصوت واللغة والاهتزاز) في مساحة التخزين الخاصة باللعبة على هاتفك." },
          {
            list: [
              "لا تغادر هذه البيانات جهازك عبر اللعبة، ولا يمكننا رؤيتها.",
              "تُحذف عند حذف اللعبة.",
              "قد تتضمنها النسخة الاحتياطية لهاتفك (iCloud أو Google) وفق شروط Apple أو Google.",
            ],
          },
        ],
      },
      {
        id: "ads",
        title: "3. الإعلانات (Google AdMob)",
        body: [
          { p: "تعرض اللعبة إعلانات فيديو بمكافأة فقط، ولا يبدأ الإعلان إلا بعد أن تضغط على زر يعرض مكافأة. لا توجد إعلانات بانر ولا إعلانات تفتح من تلقاء نفسها." },
          { p: "عندما تطلب اللعبة إعلاناً، تجمع خدمة AdMob من Google وتعالج ما يلي:" },
          {
            list: [
              "عنوان IP الخاص بك، ويُستنتج منه موقع تقريبي؛",
              "معرّفات الجهاز والإعلانات (معرّف الإعلانات في Android، وعلى iPhone معرّف IDFA فقط إذا سمحت بالتتبع)؛",
              "التفاعل مع الإعلانات (المشاهدات والنقرات) والنشاط الأساسي في التطبيق؛",
              "بيانات التشخيص مثل سجلات الأعطال ومعلومات الأداء.",
            ],
          },
          { p: "تستخدم Google هذه البيانات لعرض الإعلانات وقياسها ومنع الاحتيال وإساءة الاستخدام، ولعرض إعلانات مخصّصة فقط إذا سمحت بذلك. وتعمل Google وفق سياسة الخصوصية الخاصة بها:" },
          {
            links: [
              { label: "كيف تستخدم Google المعلومات من التطبيقات التي تستخدم خدماتها", href: GOOGLE.partner },
              { label: "سياسة خصوصية Google", href: GOOGLE.privacy },
              { label: "مركز إعلاناتي (التحكم في الإعلانات المخصّصة)", href: GOOGLE.adCenter },
            ],
          },
        ],
      },
      {
        id: "choices",
        title: "4. خياراتك بشأن الإعلانات",
        body: [
          {
            list: [
              "الاتحاد الأوروبي والمملكة المتحدة وسويسرا: قبل طلب أي إعلان، تعرض اللعبة نموذج الموافقة من Google. يمكنك تغيير اختيارك في أي وقت من الإعدادات › خيارات الخصوصية داخل اللعبة.",
              "iPhone وiPad: يسألك النظام ما إذا كان مسموحاً للعبة بتتبعك. إذا اخترت \"اطلب من التطبيق عدم التتبع\" فلن تتم مشاركة معرّف الإعلانات. يمكنك تغيير ذلك من إعدادات iOS › الخصوصية والأمن › التتبع.",
              "Android: يمكنك إعادة تعيين معرّف الإعلانات أو حذفه من إعدادات الهاتف › الخصوصية › الإعلانات (قد يختلف اسم القائمة حسب الهاتف).",
              "يمكنك دائماً اللعب دون مشاهدة الإعلانات.",
            ],
          },
        ],
      },
      {
        id: "purchases",
        title: "5. المشتريات داخل التطبيق",
        body: [
          { p: "إذا اشتريت شيئاً في اللعبة، يتولى App Store أو Google Play عملية الدفع بالكامل. لا نرى بيانات بطاقتك أو حسابك أبداً، بل نتلقى فقط تأكيداً بنجاح الشراء لنسلّمك العنصر. وتعالج Apple وGoogle بيانات الدفع وفق سياسات الخصوصية الخاصة بهما." },
        ],
      },
      {
        id: "not",
        title: "6. ما لا نفعله",
        body: [
          {
            list: [
              "لا نطلب حساباً، ولا الوصول إلى جهات الاتصال أو الصور أو الميكروفون أو الكاميرا أو الموقع الدقيق.",
              "لا نبيع البيانات الشخصية ولا نؤجرها.",
              "لا نستخدم في اللعبة أي أدوات تحليل أو تتبع خاصة بنا.",
            ],
          },
          { p: "إذا أضفنا خدمة جديدة تعالج بيانات شخصية (مثل تقارير الأعطال أو الحفظ السحابي)، فسنحدّث هذه السياسة قبل تفعيلها." },
        ],
      },
      {
        id: "children",
        title: "7. الأطفال",
        body: [
          { p: "اللعبة غير موجّهة للأطفال دون 13 عاماً أو دون السن الأدنى للموافقة الرقمية في بلدك. لا نجمع عن علم بيانات شخصية من الأطفال. إذا كنت تعتقد أن طفلاً قدّم لنا بيانات شخصية، فتواصل معنا وسنساعد في حذفها." },
        ],
      },
      {
        id: "transfers",
        title: "8. النقل الدولي ومدة الاحتفاظ",
        body: [
          { p: "قد تعالج Google بيانات الإعلانات في دول أخرى، منها الولايات المتحدة، وفق الضمانات الموضّحة في سياسة الخصوصية الخاصة بها. تبقى البيانات على جهازك حتى تحذف اللعبة، وتحتفظ Google ببيانات الإعلانات للمدد المحددة في سياستها." },
        ],
      },
      {
        id: "rights",
        title: "9. حقوقك",
        body: [
          { p: "بحسب مكان إقامتك، يحق لك أن تعرف البيانات التي تتم معالجتها عنك، وأن تطلب تصحيحها أو حذفها، وأن تعترض على معالجتها، وأن تسحب موافقتك في أي وقت، وأن تقدّم شكوى إلى جهة حماية البيانات المختصة." },
          { p: "بما أننا لا نحتفظ ببيانات شخصية على خوادمنا، فإن معظم الطلبات تتعلق بمعالجة Google. راسلنا على {email} وسنرد خلال 30 يوماً ونساعدك في الوصول إلى الجهة الصحيحة." },
        ],
      },
      {
        id: "website",
        title: "10. هذا الموقع",
        body: [
          { p: "لا يستخدم هذا الموقع ملفات تعريف الارتباط ولا أدوات التحليل. يعمل الموقع على خادمنا الخاص خلف Cloudflare، وتعالج Cloudflare وخادمنا سجلات الطلبات المعتادة، بما فيها عناوين IP، لتقديم الموقع والحفاظ على أمنه." },
        ],
      },
      {
        id: "changes",
        title: "11. التغييرات على هذه السياسة",
        body: [
          { p: "ننشر أي تغيير على هذه الصفحة ونحدّث التاريخ في أعلاها. وإذا كان التغيير جوهرياً فسنذكره أيضاً في اللعبة أو في ملاحظات الإصدار في المتجر." },
        ],
      },
    ],
  },
  support: {
    title: "الدعم",
    lead: "وجدت خطأ أو فقدت شيئاً أو لديك فكرة؟ راسلنا. نقرأ كل رسالة.",
    emailLabel: "راسلنا بالبريد",
    emailHint: "يرجى ذكر طراز هاتفك وإصدار النظام ووصف قصير لما حدث. لقطة الشاشة تساعد كثيراً.",
    faqTitle: "الأسئلة الشائعة",
    faq: [
      {
        q: "هل أحتاج إلى اتصال بالإنترنت؟",
        a: ["لا. يمكنك لعب اللعبة كاملة بدون نت. تحتاج إلى اتصال فقط لمشاهدة إعلان بمكافأة أو لإتمام عملية شراء."],
      },
      {
        q: "هل سأرى إعلانات لم أخترها؟",
        a: ["لا. لا يبدأ الإعلان إلا بعد أن تضغط على زر يعرض مكافأة. لا توجد إعلانات بانر، ولا شيء يقاطع المباراة."],
      },
      {
        q: "هل يمكنني نقل تقدّمي إلى هاتف جديد؟",
        a: [
          "يُحفظ تقدّمك على هاتفك فقط، ولا يمكننا رؤيته أو استعادته أو نقله.",
          "قد ينقله النسخ الاحتياطي الكامل للهاتف واستعادته (iCloud أو Google)، بحسب هاتفك وإعداداته.",
        ],
      },
      {
        q: "كيف أحذف بياناتي؟",
        a: [
          "احذف اللعبة من هاتفك، فيُحذف كل ما حفظته اللعبة.",
          "بالنسبة لبيانات الإعلانات لدى Google، استخدم مركز إعلاناتي أو أعد تعيين معرّف الإعلانات من إعدادات هاتفك. التفاصيل في سياسة الخصوصية.",
        ],
      },
      {
        q: "لم يصلني شيء اشتريته.",
        a: ["يتولى App Store أو Google Play عمليات الشراء. راسلنا مع رقم الطلب الموجود في إيصال الشراء وسنحلّ المشكلة."],
      },
      {
        q: "كيف أغيّر خيارات خصوصية الإعلانات؟",
        a: [
          "الاتحاد الأوروبي والمملكة المتحدة وسويسرا: داخل اللعبة من الإعدادات › خيارات الخصوصية.",
          "iPhone: إعدادات iOS › الخصوصية والأمن › التتبع.",
        ],
      },
    ],
  },
  footer: { rights: "جميع الحقوق محفوظة." },
};

const all: Record<BhcLang, Content> = { en, tr, de, ar };

export function getContent(lang: BhcLang): Content {
  return all[lang];
}

/** {email} ve {publisher} yer tutucularını doldurur. */
export function fill(text: string): string {
  return text.replaceAll("{email}", SITE.contactEmail).replaceAll("{publisher}", SITE.publisher);
}
