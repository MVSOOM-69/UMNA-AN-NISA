
/* =========================================
   UMNA AN-NISA — ENGLISH / TURKISH
   Bilingual language system
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const translations = {

    ".intro-label": [
      "BİRLEŞMİŞ MÜSLÜMAN MİLLETLER DERNEĞİ"
    ],

    ".intro-subtitle": ["KONSEY"],

    "#mainNav a": [
      "Ana Sayfa",
      "Hakkımızda",
      "İlkelerimiz",
      "Genel Kurul",
      "Girişimler",
      "Yönetim",
      "İletişim"
    ],

    ".hero .eyebrow": [
      "BİRLEŞMİŞ MÜSLÜMAN MİLLETLER DERNEĞİ"
    ],

    ".hero-description": [
      "Liderlik, Diplomasi ve Uluslararası Politika Platformu."
    ],

    ".hero-actions a": [
      "Konseyi Keşfedin",
      "Çalışmalarımızı İnceleyin"
    ],

    ".hero-bottom span": [
      "BİLGELİK",
      "ADALET",
      "DANIŞMA",
      "TEMSİL"
    ],

    ".scroll-indicator span:first-child": [
      "KEŞFETMEK İÇİN KAYDIRIN"
    ],

    ".introduction .section-heading .eyebrow": [
      "KONSEY HAKKINDA"
    ],

    ".introduction .section-heading h2": [
      "Liderlik İçin Bir <em>Alan.</em><br>İlerlemeye Yönelik Bir <em>Taahhüt.</em>"
    ],

    ".intro-number p": ["KURUMUMUZ"],

    ".intro-copy > p": [
      "UMNA AN-NISA Konseyi, Birleşmiş Müslüman Milletler Derneği'nin (UMNA) kadın liderliği ve politika platformudur.",

      "Diplomasi, yönetişim, eleştirel düşünme, disiplinlerarası araştırma ve politika odaklı diyalog yoluyla genç kadın liderleri küresel ve bölgesel sorunlarla ilgilenmeye hazırlar.",

      "Yapılandırılmış müzakereler ve sorumlu uluslararası katılım aracılığıyla Konsey, kadınların politika oluşturma süreçlerine ve küresel iş birliğine katılımını güçlendirmeyi amaçlar."
    ],

    ".text-link": [
      "Girişimlerimizi Keşfedin →"
    ],

    ".vision-card .eyebrow": ["VİZYONUMUZ"],
    ".vision-card h2": [
      "Hayal Ettiğimiz <em>Gelecek.</em>"
    ],
    ".vision-card > p:last-child": [
      "Barış, adalet ve sürdürülebilir kalkınma için etik liderliği, politika yeniliklerini ve küresel yönetişime kapsayıcı katılımı geliştirerek geleceğin kadın liderlerini yetiştiren saygın bir uluslararası platform olmak."
    ],

    ".mission-card .eyebrow": ["MİSYONUMUZ"],
    ".mission-card h2": [
      "Çalışmalarımızın <em>Amacı.</em>"
    ],
    ".mission-card > p:last-child": [
      "Genç kadın liderleri eleştirel düşünme, etik sorumluluk, disiplinlerarası araştırma ve politika odaklı diyalog yoluyla küresel ve bölgesel sorunlarla ilgilenmeye hazırlamak; bilinçli politika oluşturmayı ve sorumlu uluslararası katılımı mümkün kılmak."
    ],

    ".principles-section .section-heading .eyebrow": [
      "TEMELLERİMİZ"
    ],
    ".principles-section .section-heading h2": [
      "Dört İlke.<br><em>Tek Bir Ortak Amaç.</em>"
    ],
    ".principles-section .section-heading > p:last-child": [
      "Kimliğimize, müzakerelerimize ve kurumsal sorumluluklarımıza yön veren değerler."
    ],

    ".principles-grid .principle-card h4": [
      "Bilgelik",
      "Adalet",
      "Danışma",
      "Temsil"
    ],

    ".principles-grid .principle-card > p:not(.arabic)": [
      "Her müzakere ve karara bilgili ve düşünceli bir değerlendirme yön verir.",
      "Adalet, eşitlik ve insan onuru her katılımcı ve toplum için temel değerlerdir.",
      "Kararlar diyalog, istişare ve uzlaşma yoluyla güçlenir.",
      "Kadınların sesleri ve bakış açıları politika oluşturma ve küresel yönetişim süreçlerinde merkezi bir yere sahiptir."
    ],

    ".additional-values span": [
      "İNSAN ONURU",
      "KARŞILIKLI SAYGI",
      "ORTAK SORUMLULUK"
    ],

    ".assembly-content .eyebrow": [
      "2025–2026 GENEL KURULU"
    ],
    ".assembly-content h2": [
      "İşgal Altındaki<br><em>Kadınlar ve Kız Çocukları.</em>"
    ],
    ".assembly-content > p": [
      "İşgal altındaki ve çatışmalardan etkilenen bölgelerde kadınları ve kız çocuklarını etkileyen insani sorunları ve yapısal adaletsizlikleri ele almak."
    ],
    ".assembly-content .button": [
      "Resmî Sonuçları İnceleyin"
    ],

    ".assembly-side .eyebrow": [
      "TAAHHÜDÜMÜZ"
    ],
    ".assembly-side h3": [
      "Diyalogdan<br>Sorumlu Eyleme."
    ],
    ".assembly-side > p": [
      "Politika odaklı tartışmaları, insani farkındalığı ve ilkeli uluslararası katılımı geliştirmek."
    ],

    ".methodology-section .section-heading .eyebrow": [
      "YÖNTEMİMİZ"
    ],
    ".methodology-section .section-heading h2": [
      "Hazırlıktan<br><em>Politika Geliştirmeye.</em>"
    ],

    ".method-item h3": [
      "Rehberlik ve Hazırlık",
      "Yapılandırılmış Diyalog",
      "Politika ve Sonuçlar"
    ],
    ".method-item p": [
      "Gündemi, prosedürleri, kurumsal ilkeleri ve ilgili arka plan bilgilerini incelemek.",
      "Yönetilen tartışmalara, müzakerelere ve uzlaşma odaklı değerlendirmelere katılmak.",
      "Resmî sonuçları ortaklaşa geliştirmek ve süreci değerlendirmek."
    ],

    ".initiatives-section .section-heading .eyebrow": [
      "ÇALIŞMALARIMIZ"
    ],
    ".initiatives-section .section-heading h2": [
      "Kurumsal <em>Girişimlerimiz.</em>"
    ],
    ".initiatives-section .section-heading > p:last-child": [
      "Liderliği, bilgiyi ve uluslararası iş birliğini geliştiren altı çalışma alanı."
    ],

    ".initiatives-grid .initiative-card > span": [
      "01 / GENEL KURUL",
      "02 / FORUM",
      "03 / LİDERLİK",
      "04 / İNSANİ YARDIM",
      "05 / ARAŞTIRMA",
      "06 / İŞ BİRLİĞİ"
    ],

    ".initiatives-grid .initiative-card h3": [
      "Genel Kurul",
      "Kadın, Barış ve Politika Forumu",
      "Kadın Liderliği ve Kapasite Geliştirme",
      "Eğitim ve İnsani Destek",
      "Araştırma ve Belgelendirme Birimi",
      "Diyalog ve Uluslararası İş Birliği"
    ],

    ".initiatives-grid .initiative-card p": [
      "Komite oturumları, kararlar, bildiriler ve başkanlık açıklamaları için temel platform.",
      "Kadınları ve kız çocuklarını etkileyen insani, sosyal ve kurumsal konuları ele alan akademik platform.",
      "Liderliği, müzakereyi ve eleştirel düşünmeyi destekleyen atölyeler, programlar ve simülasyonlar.",
      "Çatışmalardan etkilenen kadınlar ve kız çocukları için eğitim fırsatlarını ve insani yardımları desteklemek.",
      "Politika belgeleri, raporlar, bildiriler ve akademik yayınlar hazırlamak ve korumak.",
      "Akademik kurumlar, gençlik kuruluşları, insani yardım aktörleri ve sivil toplumla ortaklıklar kurmak."
    ],

    ".leadership-section .section-heading .eyebrow": [
      "KURUMSAL LİDERLİK"
    ],
    ".leadership-section .section-heading h2": [
      "Bir Amaçla Yönlendirilir.<br><em>Sorumlulukla Yönetilir.</em>"
    ],

    ".leadership-group > .eyebrow": [
      "YÜRÜTME YÖNETİMİ",
      "REHBERLİK KONSEYİ"
    ],

    ".leader-row > div > p": [
      "Kurucu Başkan",
      "Genel Sekreter",
      "Dönem Başkanı",
      "Danışman",
      "Baş Rehber",
      "Diplomatik Kolaylaştırıcı",
      "Etik ve Eşitlik Sorumlusu",
      "Stratejik Gözlemci",
      "Politika ve Sonuç Raportörü"
    ],

    ".departments-section .section-heading .eyebrow": [
      "KURUMSAL YAPI"
    ],
    ".departments-section .section-heading h2": [
      "<em>Birimlerimiz.</em>"
    ],

    ".departments-grid .department-card h3": [
      "İdari İşler",
      "Halkla İlişkiler",
      "Medya"
    ],
    ".departments-grid .department-card small": [
      "İdari İşler Birimi Başkanı",
      "Halkla İlişkiler Birimi Başkanı",
      "Medya Birimi Başkanı"
    ],

    ".statements-section .section-heading .eyebrow": [
      "RESMÎ BELGELER"
    ],
    ".statements-section .section-heading h2": [
      "Sözlerimiz.<br><em>Taahhütlerimiz.</em>"
    ],
    ".statements-section .section-heading > p:last-child": [
      "Genel Kurulun kurumsal sonuçları ve resmî belgeleri."
    ],

    ".document-item > div > span": [
      "KARAR",
      "BAŞKANLIK AÇIKLAMASI",
      "SONUÇ BİLDİRGESİ"
    ],
    ".document-item > div > h3": [
      "Genel Kurul Kararı",
      "Başkanlık Açıklaması",
      "Nihai Sonuç Bildirgesi"
    ],
    ".document-status": [
      "Resmî referans",
      "Resmî referans",
      "Yayımlanması bekleniyor"
    ],

    ".contact-content .eyebrow": [
      "BİZİMLE İLETİŞİME GEÇİN"
    ],
    ".contact-content h2": [
      "Diyalog<br><em>İletişimle Başlar.</em>"
    ],
    ".contact-content > p:not(.eyebrow)": [
      "Kurumsal sorular, iletişim ve iş birliği fırsatları için UMNA AN-NISA ile iletişime geçin."
    ],

    ".contact-details > div > span": [
      "E-POSTA",
      "TELEFON",
      "WEB SİTESİ",
      "ADRES"
    ],

    ".footer-brand > p": [
      "Liderlik, diplomasi, politika ve uluslararası iş birliği platformu."
    ],

    ".footer-links a": [
      "Hakkımızda",
      "İlkelerimiz",
      "Genel Kurul",
      "Girişimler",
      "Yönetim",
      "İletişim"
    ],

    ".footer-bottom > p:last-child": [
      "Birleşmiş Müslüman Milletler Derneği"
    ]

  };


  /* SAVE ORIGINAL ENGLISH CONTENT */

  const originalContent = new Map();

  Object.keys(translations).forEach(selector => {
    document.querySelectorAll(selector).forEach(element => {
      originalContent.set(element, element.innerHTML);
    });
  });


  /* CREATE LANGUAGE SWITCHER */

  const header = document.querySelector(".site-header");
  const mainNav = document.getElementById("mainNav");

  const languageButton = document.createElement("button");

  languageButton.id = "languageToggle";
  languageButton.className = "language-toggle";
  languageButton.type = "button";
  languageButton.textContent = "TR";
  languageButton.setAttribute("aria-label", "Switch language to Turkish");


  /* ADD BUTTON TO NAVIGATION */

  if (header && mainNav) {
    header.insertBefore(languageButton, mainNav);
  }


  /* LANGUAGE SWITCHER DESIGN */

  const languageStyle = document.createElement("style");

  languageStyle.textContent = `
    .language-toggle {
      flex-shrink: 0;
      margin-left: 20px;
      padding: 8px 13px;
      min-width: 46px;
      border: 1px solid #D8BC91;
      background: transparent;
      color: #D8BC91;
      font-family: 'Lato', sans-serif;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.12em;
      cursor: pointer;
      transition: all 0.35s ease;
      position: relative;
      z-index: 1002;
    }

    .language-toggle:hover {
      background: #D8BC91;
      color: #3B1D26;
    }

    .language-toggle:focus-visible {
      outline: 2px solid #D8BC91;
      outline-offset: 4px;
    }

    @media (max-width: 900px) {
      .language-toggle {
        margin-left: auto;
        margin-right: 18px;
      }
    }
  `;

  document.head.appendChild(languageStyle);


  /* APPLY LANGUAGE */

  function setLanguage(language) {

    Object.entries(translations).forEach(([selector, values]) => {

      const elements = document.querySelectorAll(selector);

      elements.forEach((element, index) => {

        if (language === "tr" && values[index] !== undefined) {
          element.innerHTML = values[index];
        } else {
          element.innerHTML = originalContent.get(element);
        }

      });

    });

    document.documentElement.lang = language;

    if (language === "tr") {
      document.title = "UMNA AN-NISA Konseyi | Liderlik ve Politika";
      document.querySelector('meta[name="description"]')
        ?.setAttribute(
          "content",
          "UMNA AN-NISA Konseyi — Diplomasi, yönetişim, kamu politikası ve uluslararası iş birliği alanlarında kadın liderleri yetiştiren uluslararası platform."
        );

      languageButton.textContent = "EN";
      languageButton.setAttribute(
        "aria-label",
        "Switch language to English"
      );

    } else {
      document.title = "UMNA AN-NISA Council | Leadership & Policy";
      document.querySelector('meta[name="description"]')
        ?.setAttribute(
          "content",
          "UMNA AN-NISA Council — An international platform preparing emerging female leaders for diplomacy, governance, public policy and international cooperation."
        );

      languageButton.textContent = "TR";
      languageButton.setAttribute(
        "aria-label",
        "Dili Türkçeye değiştir"
      );
    }

    try {
      localStorage.setItem("umnaLanguage", language);
    } catch (error) {
      console.warn("Language preference could not be saved.");
    }
  }


  /* BUTTON ACTION */

  languageButton.addEventListener("click", () => {

    const currentLanguage = document.documentElement.lang;

    setLanguage(currentLanguage === "en" ? "tr" : "en");

  });


  /* RESTORE VISITOR'S PREFERENCE */

  let savedLanguage = "en";

  try {
    savedLanguage = localStorage.getItem("umnaLanguage") || "en";
  } catch (error) {
    savedLanguage = "en";
  }

  setLanguage(savedLanguage);

  console.log("UMNA AN-NISA bilingual system initialized.");

});
