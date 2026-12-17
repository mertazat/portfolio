/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  MERKEZİ İÇERİK DOSYASI
 * ─────────────────────────────────────────────────────────────────────────────
 *  Sitedeki bütün kişisel bilgiler yalnızca bu dosyadan gelir.
 *  Bir bilgiyi değiştirmek için sadece burayı düzenlemeniz yeterli.
 *
 *  • "[Doldurun: …]" / "[Fill in: …]" ile işaretli alanlar henüz bilinmeyen
 *    bilgilerdir. Kalanları görmek için:  npm run check:content
 *  • Opsiyonel alanları (?) silerseniz ya da boş bırakırsanız ilgili arayüz
 *    parçası otomatik olarak gizlenir.
 *  • İki dilli alanlar { tr: "...", en: "..." } biçimindedir.
 *  • Aynı veriler AI asistanının bilgi tabanı olarak da kullanılır.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import type { Localized, SiteContent } from "./types";

/** Doldurulması gereken iki dilli alanlar için kısayol. */
const todo = (tr: string, en: string): Localized => ({
  tr: `[Doldurun: ${tr}]`,
  en: `[Fill in: ${en}]`,
});

export const content: SiteContent = {
  // ───────────────────────────── PROFİL ─────────────────────────────
  profile: {
    name: "Mert Azat Söğüt",
    initials: "MS",
    title: {
      tr: "Bilgisayar Mühendisi",
      en: "Computer Engineer",
    },
    // Hero'da isim ve unvanın altında görünen kısa tanıtım (opsiyonel):
    // intro: { tr: "…", en: "…" },
    about: [
      {
        tr: "Doğuş Üniversitesi'nde İngilizce Bilgisayar Mühendisliği son sınıf öğrencisiyim; daha önce İstanbul Kent Üniversitesi Bilgisayar Programcılığı bölümünü okul birincisi olarak tamamladım. Microsoft AI Innovators Internship Program'da çevrimdışı çalışan Türkçe bir RAG asistanı geliştirdim; Uzman CRM ve PayPorter'daki stajlarımda .NET/C#, Dynamics 365 CRM ve yapay zekâ destekli uygulamalar üzerinde çalıştım.",
        en: "I'm a senior Computer Engineering student (English-medium) at Doğuş University, and previously graduated top of my class in Computer Programming at Istanbul Kent University. At the Microsoft AI Innovators Internship Program I built an offline Turkish RAG assistant; during my internships at Uzman CRM and PayPorter I worked on .NET/C#, Dynamics 365 CRM and AI-powered applications.",
      },
      {
        tr: "Yerel LLM ve RAG sistemlerinden Android uygulamalarına, Yocto tabanlı gömülü Linux'tan STM32 mikrodenetleyicilere kadar farklı katmanlarda üretim yapmayı seviyorum. 2023'ten bu yana Doğuş Üniversitesi İHA takımı DOU-AERO'nun kaptanıyım; TEKNOFEST Savaşan İHA yarışmasında 2025'te 15., 2026'da 13. olduk. Daha önce Google Developer Student Clubs Turkey'de çekirdek takım lideri olarak görev aldım.",
        en: "I enjoy building across the stack — from local LLM and RAG systems to Android apps, Yocto-based embedded Linux and STM32 microcontrollers. Since 2023 I've captained DOU-AERO, Doğuş University's UAV team, placing 15th (2025) and 13th (2026) in the TEKNOFEST Fighting UAV competition. I previously served as a Core Team Lead at Google Developer Student Clubs Turkey.",
      },
    ],
    facts: [
      {
        label: { tr: "Bölüm", en: "Major" },
        value: {
          tr: "Bilgisayar Mühendisliği (İngilizce)",
          en: "Computer Engineering (English-medium)",
        },
      },
      {
        label: { tr: "Mezuniyet", en: "Graduation" },
        value: { tr: "Haziran 2027", en: "June 2027" },
      },
      {
        label: { tr: "Konum", en: "Location" },
        value: { tr: "İstanbul", en: "Istanbul, Türkiye" },
      },
      {
        label: { tr: "Odak", en: "Focus" },
        value: { tr: "Yapay Zekâ · .NET · Android · Gömülü", en: "AI · .NET · Android · Embedded" },
      },
      {
        label: { tr: "Yabancı diller", en: "Languages" },
        value: { tr: "İngilizce (B2), Fransızca (A2)", en: "English (B2), French (A2)" },
      },
    ],
    location: { tr: "İstanbul", en: "Istanbul, Türkiye" },
    // Fotoğrafınızı public/images/profile.jpg olarak ekleyip aşağıdaki satırı açın.
    // photo: "/images/profile.jpg",
    email: "mertazat@hotmail.com",
    socials: {
      linkedin: "https://www.linkedin.com/in/mertazatsogut/",
      github: "https://github.com/mertazat",
    },
    // PDF dosyalarınızı public/cv/ klasörüne koyun.
    // İngilizce CV eklerseniz en: "/cv/cv-en.pdf" satırını ekleyin.
    cv: {
      tr: "/cv/Mert_Azat_Sogut_CV.pdf",
      en: "/cv/Mert_Azat_Sogut_CV.pdf",
    },
    // Fotoğraf yerine Hero'da gösterilen kod kartı
    heroCard: {
      focus: ["AI", ".NET", "Android", "Embedded"],
      stack: ["Python", "C#", "Kotlin", "C++"],
      badges: [
        { label: "Microsoft AI Innovators", sub: { tr: "Yapay Zekâ Stajyeri · 2026", en: "AI Intern · 2026" } },
        { label: "TEKNOFEST 13.", sub: { tr: "Savaşan İHA · Takım Kaptanı", en: "Fighting UAV · Team Captain" } },
      ],
    },
    // Hero'daki durum rozeti (opsiyonel), örn.:
    // availability: { tr: "Yeni fırsatlara açığım", en: "Open to new opportunities" },
  },

  // ───────────────────────────── DENEYİM ─────────────────────────────
  experience: [
    {
      company: "Microsoft AI Innovators",
      role: { tr: "Yapay Zekâ Stajyeri", en: "AI Intern" },
      employmentType: { tr: "Staj", en: "Internship" },
      start: "2026-07",
      end: "2026-10",
      summary: {
        tr: "Microsoft AI Innovators Internship Program kapsamında çevrimdışı çalışan Türkçe doküman soru-cevap asistanı Local RAG Assistant'ı geliştirdim.",
        en: "As part of the Microsoft AI Innovators Internship Program, I built Local RAG Assistant, an offline question-answering assistant for Turkish documents.",
      },
      highlights: [
        {
          tr: "Python, Foundry Local ve SQLite ile tamamen yerelde çalışan bir RAG hattı kurdum.",
          en: "Built a fully local RAG pipeline with Python, Foundry Local and SQLite.",
        },
        {
          tr: "Query expansion ile doğruluğu 14/20'den 19/20'ye çıkardım; 30 testte sıfır halüsinasyon.",
          en: "Raised accuracy from 14/20 to 19/20 with query expansion; zero hallucinations across 30 tests.",
        },
      ],
      tech: ["Python", "Foundry Local", "SQLite", "RAG", "LLM"],
    },
    {
      company: "Uzman CRM",
      role: { tr: "Yazılım Geliştirici (Stajyer)", en: "Software Developer Intern" },
      employmentType: { tr: "Staj", en: "Internship" },
      start: "2025-07",
      end: "2025-10",
      summary: {
        tr: "Microsoft Dynamics 365 CRM üzerinde .NET ve C# ile müşteri projelerinin geliştirilmesinde görev aldım.",
        en: "Contributed to customer projects on Microsoft Dynamics 365 CRM using .NET and C#.",
      },
      highlights: [
        {
          tr: "Mevcut CRM modüllerinin iyileştirilmesi, özelleştirilmesi ve hata düzeltmeleri üzerinde çalıştım.",
          en: "Worked on improving, customizing and fixing bugs in existing CRM modules.",
        },
      ],
      tech: [".NET", "C#", "Dynamics 365 CRM"],
    },
    {
      company: "PayPorter",
      role: { tr: "Yazılım Geliştirici (Stajyer)", en: "Software Developer Intern" },
      employmentType: { tr: "Staj", en: "Internship" },
      start: "2022-11",
      end: "2023-01",
      summary: {
        tr: "Yapay zekâ destekli bir sohbet botu ve kodu dışarı göndermeden çalışan yerel bir kod asistanı geliştirdim.",
        en: "Built an AI-powered chatbot and a local code assistant that never sends code outside the company.",
      },
      highlights: [
        {
          tr: "JavaScript ile yapay zekâ bağlantılı bir sohbet botu (chatbot) geliştirdim.",
          en: "Developed an AI-connected chatbot in JavaScript.",
        },
        {
          tr: "Payporter Local AI: Kodu dışarı göndermeden analiz eden yerel LLM/RAG kod asistanı geliştirdim.",
          en: "Payporter Local AI: built a local LLM/RAG code assistant that analyzes code without sending it externally.",
        },
      ],
      tech: ["JavaScript", "LLM", "RAG"],
    },
  ],

  // ───────────────────────────── PROJELER ─────────────────────────────
  projects: [
    {
      slug: "local-rag-assistant",
      title: "Local RAG Assistant",
      category: { tr: "Yapay Zekâ · RAG", en: "AI · RAG" },
      year: "2026",
      featured: true,
      summary: {
        tr: "Çevrimdışı çalışan Türkçe doküman soru-cevap asistanı. Microsoft AI Innovators stajında geliştirildi.",
        en: "An offline question-answering assistant for Turkish documents, built during the Microsoft AI Innovators internship.",
      },
      problem: {
        tr: "Türkçe dokümanlar üzerinde, verileri dışarı göndermeden ve internete bağlı olmadan güvenilir yanıt veren bir asistana ihtiyaç vardı.",
        en: "The goal was an assistant that answers reliably over Turkish documents without sending data outside or requiring an internet connection.",
      },
      solution: {
        tr: "Python, Foundry Local ve SQLite ile tamamen yerelde çalışan bir RAG hattı kurdum. Erişim kalitesini artırmak için query expansion (sorgu genişletme) uyguladım.",
        en: "I built a fully local RAG pipeline with Python, Foundry Local and SQLite, and applied query expansion to improve retrieval quality.",
      },
      results: [
        {
          tr: "Query expansion ile doğruluk 14/20'den 19/20'ye çıktı.",
          en: "Query expansion raised accuracy from 14/20 to 19/20.",
        },
        {
          tr: "30 testte sıfır halüsinasyon.",
          en: "Zero hallucinations across 30 tests.",
        },
      ],
      metrics: [
        { value: "19/20", label: { tr: "Doğruluk (önce 14/20)", en: "Accuracy (was 14/20)" } },
        { value: "0", label: { tr: "Halüsinasyon / 30 test", en: "Hallucinations / 30 tests" } },
        { value: "30", label: { tr: "Test senaryosu", en: "Test cases" } },
      ],
      tech: ["Python", "Foundry Local", "SQLite", "RAG", "Query Expansion", "Semantic Search"],
      links: {},
    },
    {
      slug: "parking-gate-app",
      title: "Otopark Giriş-Çıkış Uygulaması",
      category: { tr: "Android · Kotlin", en: "Android · Kotlin" },
      featured: true,
      summary: {
        tr: "Kadıköy Moda Otoparkı için el terminallerinde barkod ve QR kod okuyarak araç giriş-çıkışlarını kontrol eden Android uygulaması.",
        en: "An Android app for Kadıköy Moda Parking that tracks vehicle entries and exits by scanning barcodes and QR codes on handheld terminals.",
      },
      problem: {
        tr: "Otoparkta araç giriş ve çıkışlarının el terminalleri üzerinden hızlı ve kontrollü şekilde takip edilmesi gerekiyordu.",
        en: "The parking lot needed a fast, controlled way to track vehicle entries and exits on handheld terminals.",
      },
      solution: {
        tr: "El terminallerinde çalışan, barkod ve QR kod okuyarak araç giriş-çıkışlarını kontrol eden bir Kotlin Android uygulaması geliştirdim.",
        en: "I developed a Kotlin Android app running on handheld terminals that verifies vehicle entries and exits by scanning barcodes and QR codes.",
      },
      results: [
        {
          tr: "Uygulama işletmenin kullanımına sunuldu.",
          en: "The app was delivered to and is used by the business.",
        },
      ],
      metrics: [],
      tech: ["Kotlin", "Android", "Barcode/QR Scanning"],
      links: {},
    },
    {
      slug: "ratepulse",
      title: "RatePulse",
      category: { tr: "Android · ASP.NET Core · Firebase", en: "Android · ASP.NET Core · Firebase" },
      featured: true,
      summary: {
        tr: "Kur takibi, grafikler ve hedef kur uyarıları sunan döviz kuru takip uygulaması.",
        en: "A currency rate tracker with live rates, charts and target-rate alerts.",
      },
      problem: {
        tr: "Kullanıcıların döviz kurlarını takip edebilmesi ve belirledikleri hedef kura ulaşıldığında bildirim alabilmesi.",
        en: "Letting users follow exchange rates and get notified when a target rate they set is reached.",
      },
      solution: {
        tr: "Kotlin ile Android uygulaması geliştirdim. ASP.NET Core 8 API kurları Firestore'a yazıyor ve FCM ile bildirim gönderiyor; yönetim için Firebase Auth korumalı bir MVC panel hazırladım.",
        en: "I built a Kotlin Android app. An ASP.NET Core 8 API writes rates to Firestore and sends notifications via FCM; I also built an MVC admin panel secured with Firebase Auth.",
      },
      results: [
        {
          tr: "Mobil uygulama, API ve yönetim panelinden oluşan uçtan uca bir sistem.",
          en: "An end-to-end system spanning a mobile app, an API and an admin panel.",
        },
        {
          tr: "Hedef kur uyarıları FCM ile anlık bildirim olarak iletiliyor.",
          en: "Target-rate alerts are delivered as push notifications via FCM.",
        },
      ],
      metrics: [],
      tech: ["Kotlin", "ASP.NET Core 8", "Firestore", "FCM", "Firebase Auth", "MVC"],
      links: {},
    },
    {
      slug: "reflexwall-supervisor",
      title: "ReflexWall Supervisor",
      category: { tr: "Gömülü Linux · C++", en: "Embedded Linux · C++" },
      summary: {
        tr: "Yocto gömülü Linux'ta Qt kiosk uygulamasını izleyip çöktüğünde yeniden başlatan C++17 süreç yöneticisi.",
        en: "A C++17 process supervisor that monitors a Qt kiosk app on Yocto embedded Linux and restarts it when it crashes.",
      },
      problem: {
        tr: "Gömülü cihazdaki Qt kiosk uygulaması çöktüğünde sistemin kendiliğinden toparlanması gerekiyordu.",
        en: "The Qt kiosk application on the embedded device needed to recover automatically after crashes.",
      },
      solution: {
        tr: "C++17 ile bir süreç yöneticisi yazdım: kademeli yeniden deneme, SIGTERM/SIGKILL ile kontrollü kapanış ve journalctl üzerinden loglama.",
        en: "I wrote a C++17 process supervisor with staged retries, graceful SIGTERM/SIGKILL shutdown and logging via journalctl.",
      },
      results: [
        {
          tr: "Kiosk uygulaması çöktüğünde otomatik olarak yeniden başlatılıyor ve olaylar journalctl'de kayıt altına alınıyor.",
          en: "The kiosk app restarts automatically after crashes, with events recorded in journalctl.",
        },
      ],
      metrics: [],
      tech: ["C++17", "Yocto", "Qt", "POSIX", "journalctl"],
      links: { github: "https://github.com/mertazat/come361-reflexwall-app-supervisor" },
    },
    {
      slug: "e-satis",
      title: "E-Satış",
      category: { tr: "Android · Kotlin", en: "Android · Kotlin" },
      summary: {
        tr: "Katalog, ürün detayı, sepet ve sipariş akışı içeren Android alışveriş uygulaması.",
        en: "An Android shopping app with catalog, product details, cart and checkout flow.",
      },
      problem: {
        tr: "Ürünlerin listelendiği, sepete eklendiği ve sipariş verildiği eksiksiz bir mobil alışveriş akışı.",
        en: "A complete mobile shopping flow for browsing products, adding to cart and placing orders.",
      },
      solution: {
        tr: "Kotlin ile MVVM mimarisinde (ViewModel, LiveData) geliştirdim; bağımlılık yönetimi için Hilt, ağ katmanı için Retrofit, görseller için Glide kullandım.",
        en: "Built in Kotlin with MVVM (ViewModel, LiveData), using Hilt for dependency injection, Retrofit for networking and Glide for images.",
      },
      results: [
        {
          tr: "Katalogdan siparişe kadar uçtan uca çalışan alışveriş akışı.",
          en: "An end-to-end shopping flow from catalog to order.",
        },
      ],
      metrics: [],
      tech: ["Kotlin", "MVVM", "Hilt", "Retrofit", "Glide", "LiveData"],
      links: {},
    },
    {
      slug: "payporter-local-ai",
      title: "Payporter Local AI",
      category: { tr: "Yapay Zekâ · LLM/RAG", en: "AI · LLM/RAG" },
      summary: {
        tr: "Kodu dışarı göndermeden analiz eden yerel LLM/RAG kod asistanı. PayPorter stajında geliştirildi.",
        en: "A local LLM/RAG code assistant that analyzes code without sending it externally, built during the PayPorter internship.",
      },
      problem: {
        tr: "Kaynak kodun gizliliğini koruyarak, kodu harici servislere göndermeden yapay zekâ ile analiz edebilmek.",
        en: "Analyzing source code with AI while keeping it private — without sending it to external services.",
      },
      solution: {
        tr: "Yerelde çalışan bir LLM ve RAG yapısıyla kod üzerinde soru-cevap ve analiz yapan bir asistan geliştirdim.",
        en: "I built an assistant that answers questions about and analyzes code using a locally running LLM and RAG setup.",
      },
      results: [
        {
          tr: "Kod, şirket dışına çıkmadan analiz edilebiliyor.",
          en: "Code can be analyzed without ever leaving the company.",
        },
      ],
      metrics: [],
      tech: ["LLM", "RAG"],
      links: { github: "https://github.com/mertazat/payporter-local-ai" },
    },
    {
      slug: "ai-chatbot",
      title: "AI Chatbot",
      category: { tr: "Yapay Zekâ · JavaScript", en: "AI · JavaScript" },
      summary: {
        tr: "PayPorter stajında JavaScript ile geliştirdiğim yapay zekâ bağlantılı sohbet botu.",
        en: "An AI-connected chatbot I built in JavaScript during my PayPorter internship.",
      },
      problem: todo("Chatbot'un çözdüğü problem / kullanım amacı.", "What problem the chatbot solved / its use case."),
      solution: {
        tr: "JavaScript ile yapay zekâ servisine bağlanan bir sohbet botu geliştirdim.",
        en: "I developed a chatbot in JavaScript that connects to an AI service.",
      },
      results: [todo("Elde edilen sonuç (opsiyonel)", "Outcome (optional)")],
      metrics: [],
      tech: ["JavaScript", "Chatbot"],
      links: {},
    },
    {
      slug: "greenhouse-monitoring",
      title: "Sera İzleme Sistemi",
      category: { tr: "Gömülü Sistemler · STM32", en: "Embedded Systems · STM32" },
      summary: {
        tr: "Seralardaki nem ve sıcaklığı sürekli izleyen STM32 Nucleo tabanlı gömülü sistem.",
        en: "An STM32 Nucleo-based embedded system that continuously monitors humidity and temperature in greenhouses.",
      },
      problem: {
        tr: "Seralardaki ortam koşullarının (nem, sıcaklık) sürekli olarak izlenmesi gerekiyordu.",
        en: "Greenhouse conditions (humidity, temperature) needed continuous monitoring.",
      },
      solution: {
        tr: "STM32 Nucleo mikrodenetleyicisi ile sensörlerden periyodik olarak nem ve sıcaklık verisi okuyan bir sistem geliştirdim.",
        en: "I built a system on an STM32 Nucleo microcontroller that periodically reads humidity and temperature from sensors.",
      },
      results: [
        {
          tr: "Ortam koşulları periyodik ölçümlerle sürekli izleniyor.",
          en: "Environmental conditions are monitored continuously through periodic readings.",
        },
      ],
      metrics: [],
      tech: ["STM32", "Nucleo", "Microcontroller", "Sensors"],
      links: {},
    },
    // TÜBİTAK anomali tespiti projesi CV'de yer almıyor. Detaylarını ekleyince
    // aşağıdaki şablonun başındaki /* ve sonundaki */ işaretlerini kaldırın.
    /*
    {
      slug: "tubitak-anomaly-detection",
      title: "TÜBİTAK — Anomali Tespiti",
      category: { tr: "Araştırma Projesi · Yapay Zekâ", en: "Research Project · AI" },
      featured: true,
      summary: todo("Projenin bir cümlelik özeti.", "One-sentence summary."),
      problem: todo("Çözülen problem.", "The problem solved."),
      solution: todo("Yöntem ve model.", "Approach and model."),
      results: [todo("Ölçülebilir bir sonuç", "A measurable result")],
      metrics: [],
      tech: [],
      links: {},
    },
    */
  ],

  // ───────────────────────────── YETENEKLER ─────────────────────────────
  // icon: "code" | "brain" | "database" | "layers" | "cloud" | "wrench" | "cpu" | "smartphone"
  skills: [
    {
      icon: "code",
      title: { tr: "Programlama Dilleri", en: "Programming Languages" },
      items: ["C#", "C++", "Java", "Kotlin", "JavaScript", "Python", "SQL"],
    },
    {
      icon: "brain",
      title: { tr: "Yapay Zekâ", en: "Artificial Intelligence" },
      items: ["RAG", "LLM", "Embeddings", "Foundry Local", "Semantic Search", "Query Expansion", "Chatbot"],
    },
    {
      icon: "smartphone",
      title: { tr: "Android", en: "Android" },
      items: ["Kotlin", "MVVM", "ViewModel", "LiveData", "Hilt", "Retrofit", "Glide", "Barcode/QR Scanning"],
    },
    {
      icon: "cpu",
      title: { tr: "Gömülü Sistemler", en: "Embedded Systems" },
      items: ["C++17", "STM32 (Nucleo)", "Yocto", "Gömülü Linux", "POSIX", "Qt", "journalctl"],
    },
    {
      icon: "database",
      title: { tr: "Veri Tabanları", en: "Databases" },
      items: ["SQL Server", "SQLite", "Firebase Firestore"],
    },
    {
      icon: "layers",
      title: { tr: "Teknolojiler ve Araçlar", en: "Technologies & Tools" },
      items: [".NET", "ASP.NET Core", "Dynamics 365 CRM", "Firebase", "Git"],
    },
  ],

  // ───────────────────────────── EĞİTİM ─────────────────────────────
  education: [
    {
      school: "Doğuş Üniversitesi",
      url: "https://www.dogus.edu.tr",
      degree: {
        tr: "Bilgisayar Mühendisliği (İngilizce), Lisans",
        en: "B.Sc. in Computer Engineering (English-medium)",
      },
      location: { tr: "İstanbul", en: "Istanbul" },
      end: "2027-06",
      details: [
        {
          tr: "Beklenen mezuniyet: Haziran 2027",
          en: "Expected graduation: June 2027",
        },
        {
          tr: "DOU-AERO İHA Takımı Kaptanı (2023 – günümüz): TEKNOFEST Savaşan İHA'da 2025'te 15., 2026'da 13.",
          en: "Captain, DOU-AERO UAV Team (2023 – present): 15th (2025) and 13th (2026) at TEKNOFEST Fighting UAV",
        },
      ],
    },
    {
      school: "İstanbul Kent Üniversitesi",
      degree: {
        tr: "Bilgisayar Programcılığı",
        en: "Computer Programming",
      },
      location: { tr: "İstanbul", en: "Istanbul" },
      start: "2021-09",
      end: "2023-06",
      details: [
        { tr: "Okul birincisi", en: "Graduated top of class" },
      ],
    },
  ],

  // ───────────────────────────── SERTİFİKALAR ─────────────────────────────
  certifications: [
    { name: "TEKNOFEST Savaşan İHA Yarışması — 13.lük Derece Belgesi (2026)", issuer: "TEKNOFEST" },
    { name: "TEKNOFEST Savaşan İHA Yarışması — 15.lik Derece Belgesi (2025)", issuer: "TEKNOFEST" },
    { name: "Geleceği Mobile Taşı Ideathon — Birincilik Belgesi", issuer: "İstanbul Kent Üniversitesi", date: "2022-03" },
    { name: "Blokzinciri", issuer: "HAVELSAN" },
    { name: "SQL Server İleri Seviye", issuer: "Udemy" },
    { name: "C# ile Algoritma", issuer: "Turkcell" },
    { name: "İHA Pilot", issuer: "SHGM" },
  ],
};
