/* ==========================================================================
   DONNÉES DES 10 FONDS D'ÉCRAN HAUTE RÉSOLUTION (TITRES TRILINGUES + PIXELS)
   ========================================================================== */
const wallpapersData = [
  {
    id: 1,
    file: "images/Gemini_Generated_Image_4jvn4s4jvn4s4jvn.jpg",
    title: {
      fr: "Rubans Soyeux Haïti & Salvador",
      en: "Silky Ribbons Haiti & El Salvador",
      es: "Cintas Sedosas Haití y El Salvador"
    },
    resolution: "2160 × 3840 px • 4K UHD"
  },
  {
    id: 2,
    file: "images/Gemini_Generated_Image_z40s3wz40s3wz40s.jpg",
    title: {
      fr: "Horizon Planétaire & Exploration",
      en: "Planetary Horizon & Exploration",
      es: "Horizonte Planetario y Exploración"
    },
    resolution: "2160 × 3840 px • 4K UHD"
  },
  {
    id: 3,
    file: "images/Gemini_Generated_Image_sm1j6ksm1j6ksm1j.jpg",
    title: {
      fr: "Nébuleuse Galactique Unie",
      en: "United Galactic Nebula",
      es: "Nebulosa Galáctica Unida"
    },
    resolution: "2160 × 3840 px • 4K UHD"
  },
  {
    id: 4,
    file: "images/Gemini_Generated_Image_r2c4oyr2c4oyr2c4.jpg",
    title: {
      fr: "Architecture Minimaliste en Spirale",
      en: "Minimalist Spiral Architecture",
      es: "Arquitectura Minimalista en Espiral"
    },
    resolution: "2160 × 3840 px • 4K UHD"
  },
  {
    id: 5,
    file: "images/Gemini_Generated_Image_ixr2laixr2laixr2.jpg",
    title: {
      fr: "Ondes Fluides & Glassmorphism",
      en: "Fluid Waves & Glassmorphism",
      es: "Ondas Fluidas y Glassmorphism"
    },
    resolution: "2160 × 3840 px • 4K UHD"
  },
  {
    id: 6,
    file: "images/Gemini_Generated_Image_fsdtzcfsdtzcfsdt.jpg",
    title: {
      fr: "Sommets Néon AMOLED Noir Pur",
      en: "Pure Black AMOLED Neon Peaks",
      es: "Cumbres Neón AMOLED Negro Puro"
    },
    resolution: "2160 × 3840 px • 4K UHD"
  },
  {
    id: 7,
    file: "images/Gemini_Generated_Image_3rugam3rugam3rug.jpg",
    title: {
      fr: "Cascade Naturelle des Quatre Saisons",
      en: "Four Seasons Natural Waterfall",
      es: "Cascada Natural de Cuatro Estaciones"
    },
    resolution: "2160 × 3840 px • 4K UHD"
  },
  {
    id: 8,
    file: "images/Gemini_Generated_Image_on8w7on8w7on8w7o.jpg",
    title: {
      fr: "Côte Tropicale Vue du Ciel",
      en: "Aerial Tropical Coastline",
      es: "Costa Tropical Vista desde el Cielo"
    },
    resolution: "2160 × 3840 px • 4K UHD"
  },
  {
    id: 9,
    file: "images/Gemini_Generated_Image_g3p1ppg3p1ppg3p1.jpg",
    title: {
      fr: "Lever de Soleil sur les Cimes Brumeuses",
      en: "Sunrise Over Misty Peaks",
      es: "Amanecer sobre Cumbres Brumosas"
    },
    resolution: "2160 × 3840 px • 4K UHD"
  },
  {
    id: 10,
    file: "images/Gemini_Generated_Image_4lwaqg4lwaqg4lwa.jpg",
    title: {
      fr: "Aurore Boréale & Ciel Étoilé",
      en: "Aurora Borealis & Starry Sky",
      es: "Aurora Boreal y Cielo Estrellado"
    },
    resolution: "2160 × 3840 px • 4K UHD"
  }
];

/* ==========================================================================
   DICTIONNAIRE TRILINGUE (FRANÇAIS, ANGLAIS, ESPAGNOL)
   ========================================================================== */
const translations = {
  fr: {
    brandSub: "Haïti × El Salvador",
    navMovement: "Le Mouvement",
    navGallery: "Fonds d'Écran 4K",
    navSupport: "Supporter ($2 à X)",
    navAuthor: "À propos de l'auteur",
    navCopyright: "Droits d'auteur",
    navEvents: "Événements",
    navContact: "Contact",
    langLabel: "Langue",
    darkMode: "Mode Nuit",
    lightMode: "Mode Clair",
    topbarBanner: "Collection Officielle Haute Résolution — Téléchargement Gratuit",
    btnSupportTop: "Supporter",
    heroPill: "ALLIANCE SOLIDAIRE • HAÏTI & EL SALVADOR",
    heroTitle: "Montrez votre support sur vos écrans !<br><span>Ordinateur, Téléphone et Tablette.</span>",
    heroLead: "Une image téléchargée pour montrer votre support pour le mouvement d’aide de sécurité en Haïti avec la précieuse et incommensurable aide du Salvador. Chaque fond d’écran fusionne nos couleurs nationales en haute définition universelle pour porter un message d'espoir, de paix et de renaissance sur tous vos appareils.",
    devPhone: "Téléphone",
    devTablet: "Tablette",
    devDesktop: "Ordinateur",
    heroExploreBtn: "Explorer et Télécharger Gratuitement",
    heroSupportBtn: "Supporter le Projet ($2 à X)",
    galleryTag: "GALERIE OFFICIELLE",
    galleryTitle: "Fonds d'Écran Haute Résolution",
    galleryDesc: "Cliquez sur « Télécharger » pour enregistrer gratuitement chaque création en pleine résolution sur votre téléphone, tablette ou ordinateur.",
    btnDownload: "Télécharger Gratuit",
    btnPreview: "Aperçu HD",
    supportTag: "CONTRIBUTION & SOLIDARITÉ",
    supportTitle: "Supporter le Mouvement : De $2 à X",
    supportIntro: "Tous les fonds d'écran sont accessibles gratuitement. Si vous souhaitez soutenir les créations numériques et les initiatives communautaires en Haïti, choisissez votre contribution libre (de 2 $ à X) via l'un des canaux officiels ci-dessous.",
    thankYouTitle: "Merci infiniment pour votre générosité et votre soutien !",
    thankYouMsg: "Maintenant vous aurez à choisir votre méthode de support.",
    apiNotice: "Transfert direct vers le compte officiel (API automatisée non active actuellement).",
    zelleNotice: "Paiement international rapide via Zelle.",
    labelAccountName: "Nom du compte :",
    labelPhoneNum: "Numéro MonCash :",
    labelNatcashNum: "Numéro NatCash :",
    labelZelleName: "Nom Zelle :",
    labelZelleNum: "Numéro Zelle :",
    zelleContactMention: "Contactez l’un des numéros +509 (+509 34 13 7165 ou +509 32 10 8221) pour tout paiement qui sera fait par Zelle.",
    authorTag: "CRÉATEUR & VISION",
    authorTitle: "À propos de l’auteur",
    authorRole: "Fondateur & Président — Groupe ayitiZ",
    authorBio: "Ayant étudié pendant 2 ans les sciences économiques et 5 ans les sciences informatiques, Waulney Saintilien veut toujours mettre ses projets et connaissances au service de son pays. Avec son groupe <strong>ayitiZ</strong> réunissant les jeunes de la génération Z autour de projets communs et bénéfiques pour tous, il conçoit des œuvres numériques, éducatives et culturelles pour inspirer et rassembler.",
    copyTag: "PROPRIÉTÉ INTELLECTUELLE",
    copyTitle: "Informations & Droits d’auteur",
    copyPoint1: "<strong>Soutien à la création :</strong> Le respect des droits d’auteur encourage la création artistique et la poursuite des œuvres numériques et culturelles.",
    copyPoint2: "<strong>Usage personnel autorisé :</strong> Téléchargement gratuit pour habiller vos écrans de téléphone, tablette et ordinateur.",
    copyPoint3: "<strong>Engagement collectif :</strong> Ensemble, nous bâtissons une culture dynamique, solidaire et respectueuse du travail de chacun.",
    copyThanks: "Merci sincèrement de votre soutien et de votre engagement.",
    eventsTag: "AGENDA CULTUREL & COMMUNAUTAIRE",
    eventsTitle: "Événements à venir",
    eventsEmptyHeading: "Rien à afficher pour ce moment",
    eventsEmptySub: "Les événements à venir s’afficheront ici.",
    footerDesc: "Plateforme officielle de fonds d'écran haute résolution célébrant l'amitié, la sécurité et la solidarité entre Haïti et El Salvador.",
    footerContactTitle: "Contact Direct de l'Auteur",
    btnCopy: "Copier",
    footerNavTitle: "Navigation Rapide",
    footerRights: "Tous droits réservés.",
    btnDownloadHD: "Télécharger Haute Résolution",
    toastCopied: "Copié dans le presse-papiers : ",
    toastDownloading: "Téléchargement lancé : "
  },

  en: {
    brandSub: "Haiti × El Salvador",
    navMovement: "The Movement",
    navGallery: "4K Wallpapers",
    navSupport: "Support ($2 to X)",
    navAuthor: "About the Author",
    navCopyright: "Copyright Info",
    navEvents: "Events",
    navContact: "Contact",
    langLabel: "Language",
    darkMode: "Dark Mode",
    lightMode: "Light Mode",
    topbarBanner: "Official High-Resolution Collection — Free Download",
    btnSupportTop: "Support",
    heroPill: "SOLIDARITY ALLIANCE • HAITI & EL SALVADOR",
    heroTitle: "Show your support on your screens!<br><span>Computer, Phone, and Tablet.</span>",
    heroLead: "A downloaded image to show your support for the security assistance movement in Haiti with the precious and immeasurable help of El Salvador. Every wallpaper blends our national colors in universal high definition to carry a message of hope, peace, and renewal across all your devices.",
    devPhone: "Phone",
    devTablet: "Tablet",
    devDesktop: "Computer",
    heroExploreBtn: "Explore & Download for Free",
    heroSupportBtn: "Support the Project ($2 to X)",
    galleryTag: "OFFICIAL GALLERY",
    galleryTitle: "High-Resolution Wallpapers",
    galleryDesc: "Click 'Download' to freely save each design in full resolution onto your phone, tablet, or computer.",
    btnDownload: "Free Download",
    btnPreview: "HD Preview",
    supportTag: "CONTRIBUTION & SOLIDARITY",
    supportTitle: "Support the Movement: From $2 to X",
    supportIntro: "All wallpapers are completely free to download. If you wish to support digital creations and community initiatives in Haiti, choose your contribution (from $2 to X) through any official channel below.",
    thankYouTitle: "Thank you sincerely for your generosity and support!",
    thankYouMsg: "Now you will choose your support method.",
    apiNotice: "Direct transfer to the official account (automated API currently unavailable).",
    zelleNotice: "Fast international payment via Zelle.",
    labelAccountName: "Account Name:",
    labelPhoneNum: "MonCash Number:",
    labelNatcashNum: "NatCash Number:",
    labelZelleName: "Zelle Name:",
    labelZelleNum: "Zelle Number:",
    zelleContactMention: "Please contact one of the +509 numbers (+509 34 13 7165 or +509 32 10 8221) for any payment made via Zelle.",
    authorTag: "CREATOR & VISION",
    authorTitle: "About the Author",
    authorRole: "Founder & President — ayitiZ Group",
    authorBio: "Having studied Economics for 2 years and Computer Science for 5 years, Waulney Saintilien is dedicated to putting his projects and knowledge at the service of his country. With his group <strong>ayitiZ</strong> bringing Generation Z youth together around shared, beneficial projects, he designs digital, educational, and cultural works to inspire and unite.",
    copyTag: "INTELLECTUAL PROPERTY",
    copyTitle: "Information & Copyright",
    copyPoint1: "<strong>Supporting Creativity:</strong> Respecting copyright encourages artistic creation and continued digital and cultural works.",
    copyPoint2: "<strong>Personal Use Authorized:</strong> Free download to customize your phone, tablet, and computer screens.",
    copyPoint3: "<strong>Collective Commitment:</strong> Together, we promote a vibrant culture that respects everyone's creative work.",
    copyThanks: "Thank you sincerely for your support and commitment.",
    eventsTag: "CULTURAL & COMMUNITY AGENDA",
    eventsTitle: "Upcoming Events",
    eventsEmptyHeading: "Nothing to display at the moment",
    eventsEmptySub: "Upcoming events will appear here.",
    footerDesc: "Official high-resolution wallpaper platform celebrating friendship, security, and solidarity between Haiti and El Salvador.",
    footerContactTitle: "Direct Author Contact",
    btnCopy: "Copy",
    footerNavTitle: "Quick Navigation",
    footerRights: "All rights reserved.",
    btnDownloadHD: "Download High Resolution",
    toastCopied: "Copied to clipboard: ",
    toastDownloading: "Download started: "
  },

  es: {
    brandSub: "Haití × El Salvador",
    navMovement: "El Movimiento",
    navGallery: "Fondos de Pantalla 4K",
    navSupport: "Apoyar ($2 a X)",
    navAuthor: "Sobre el Autor",
    navCopyright: "Derechos de Autor",
    navEvents: "Eventos",
    navContact: "Contacto",
    langLabel: "Idioma",
    darkMode: "Modo Noche",
    lightMode: "Modo Claro",
    topbarBanner: "Colección Oficial en Alta Resolución — Descarga Gratuita",
    btnSupportTop: "Apoyar",
    heroPill: "ALIANZA SOLIDARIA • HAITÍ Y EL SALVADOR",
    heroTitle: "¡Muestra tu apoyo en tus pantallas!<br><span>Computadora, Teléfono y Tableta.</span>",
    heroLead: "Una imagen descargada para mostrar tu apoyo al movimiento de ayuda de seguridad en Haití con la valiosa e inconmensurable ayuda de El Salvador. Cada fondo de pantalla fusiona nuestros colores nacionales en alta definición universal para llevar un mensaje de esperanza, paz y renacimiento a todos tus dispositivos.",
    devPhone: "Teléfono",
    devTablet: "Tableta",
    devDesktop: "Computadora",
    heroExploreBtn: "Explorar y Descargar Gratis",
    heroSupportBtn: "Apoyar el Proyecto ($2 a X)",
    galleryTag: "GALERÍA OFICIAL",
    galleryTitle: "Fondos de Pantalla de Alta Resolución",
    galleryDesc: "Haz clic en «Descargar» para guardar gratuitamente cada diseño en máxima resolución en tu teléfono, tableta o computadora.",
    btnDownload: "Descarga Gratis",
    btnPreview: "Vista HD",
    supportTag: "CONTRIBUCIÓN Y SOLIDARIDAD",
    supportTitle: "Apoyar el Movimiento: De $2 a X",
    supportIntro: "Todos los fondos de pantalla son gratuitos. Si deseas apoyar las creaciones digitales y las iniciativas comunitarias en Haití, elige tu aporte libre (de $2 a X) a través de los canales oficiales a continuación.",
    thankYouTitle: "¡Muchas gracias por tu generosidad y tu apoyo!",
    thankYouMsg: "Ahora tendrás que elegir tu método de apoyo.",
    apiNotice: "Transferencia directa a la cuenta oficial (API automatizada no disponible actualmente).",
    zelleNotice: "Pago internacional rápido vía Zelle.",
    labelAccountName: "Nombre de la cuenta:",
    labelPhoneNum: "Número MonCash:",
    labelNatcashNum: "Número NatCash:",
    labelZelleName: "Nombre Zelle:",
    labelZelleNum: "Número Zelle:",
    zelleContactMention: "Contacta a uno de los números +509 (+509 34 13 7165 o +509 32 10 8221) para cualquier pago realizado por Zelle.",
    authorTag: "CREADOR Y VISIÓN",
    authorTitle: "Sobre el Autor",
    authorRole: "Fundador y Presidente — Grupo ayitiZ",
    authorBio: "Habiendo estudiado Ciencias Económicas durante 2 años y Ciencias Informáticas durante 5 años, Waulney Saintilien siempre busca poner sus proyectos y conocimientos al servicio de su país. Con su grupo <strong>ayitiZ</strong>, que reúne a jóvenes de la Generación Z en torno a proyectos comunes y beneficiosos para todos, crea obras digitales, educativas y culturales para inspirar y unir.",
    copyTag: "PROPIEDAD INTELECTUAL",
    copyTitle: "Información y Derechos de Autor",
    copyPoint1: "<strong>Apoyo a la creación:</strong> Respetar los derechos de autor fomenta la creación artística y la continuidad de las obras digitales y culturales.",
    copyPoint2: "<strong>Uso personal autorizado:</strong> Descarga gratuita para personalizar tus pantallas de teléfono, tableta y computadora.",
    copyPoint3: "<strong>Compromiso colectivo:</strong> Juntos promovemos una cultura dinámica, solidaria y respetuosa del trabajo de cada uno.",
    copyThanks: "Agradezco sinceramente tu apoyo y tu compromiso.",
    eventsTag: "AGENDA CULTURAL Y COMUNITARIA",
    eventsTitle: "Próximos Eventos",
    eventsEmptyHeading: "Nada que mostrar por el momento",
    eventsEmptySub: "Los próximos eventos aparecerán aquí.",
    footerDesc: "Plataforma oficial de fondos de pantalla en alta resolución que celebra la amistad, la seguridad y la solidaridad entre Haití y El Salvador.",
    footerContactTitle: "Contacto Directo del Autor",
    btnCopy: "Copiar",
    footerNavTitle: "Navegación Rápida",
    footerRights: "Todos los derechos reservados.",
    btnDownloadHD: "Descargar Alta Resolución",
    toastCopied: "Copiado al portapapeles: ",
    toastDownloading: "Descarga iniciada: "
  }
};

let currentLang = "fr";

/* ==========================================================================
   RENDU DE LA GALERIE AVEC TITRE + PIXEL & RÉSOLUTION AU-DESSUS DE L'IMAGE
   ========================================================================== */
function renderWallpapers() {
  const grid = document.getElementById("wallpaperGrid");
  const t = translations[currentLang];

  grid.innerHTML = wallpapersData
    .map((item) => {
      const titleText = item.title[currentLang] || item.title.fr;
      return `
        <article class="wallpaper-card">
          <div class="wallpaper-meta-top">
            <h3 class="wallpaper-title">${titleText}</h3>
            <div class="wallpaper-specs">
              <span><i class="fas fa-expand-arrows-alt"></i> ${item.resolution}</span>
              <span>JPG • HD</span>
            </div>
          </div>

          <div class="wallpaper-thumb" onclick="openLightbox(${item.id})">
            <img
              src="${item.file}"
              alt="${titleText}"
              loading="lazy"
              decoding="async"
            />
            <div class="preview-overlay">
              <span class="preview-pill"><i class="fas fa-eye"></i> ${t.btnPreview}</span>
            </div>
          </div>

          <div class="wallpaper-actions">
            <a
              href="${item.file}"
              download="AyitiZ-Salvador-${item.id}.jpg"
              class="download-btn"
              onclick="notifyDownload('${titleText.replace(/'/g, "\\'")}')"
            >
              <i class="fas fa-download"></i>
              <span>${t.btnDownload}</span>
            </a>
            <button
              type="button"
              class="support-mini-btn"
              onclick="triggerSupportRedirect()"
              title="${t.btnSupportTop}"
            >
              <i class="fas fa-heart"></i>
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

/* ==========================================================================
   CHANGEMENT DE LANGUE (FR / EN / ES)
   ========================================================================== */
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const t = translations[lang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) {
      el.innerHTML = t[key];
    }
  });

  // Mettre à jour le texte du bouton de thème selon l'état actuel
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  document.getElementById("themeText").textContent = isDark ? t.lightMode : t.darkMode;

  renderWallpapers();
}

/* ==========================================================================
   MODE NUIT SWITCHABLE
   ========================================================================== */
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeText = document.getElementById("themeText");

themeToggle.addEventListener("click", () => {
  const html = document.documentElement;
  const isDark = html.getAttribute("data-theme") === "dark";
  const nextTheme = isDark ? "light" : "dark";
  html.setAttribute("data-theme", nextTheme);

  const t = translations[currentLang];
  if (nextTheme === "dark") {
    themeIcon.className = "fas fa-sun";
    themeText.textContent = t.lightMode;
  } else {
    themeIcon.className = "fas fa-moon";
    themeText.textContent = t.darkMode;
  }
});

/* ==========================================================================
   REDIRECTION SUPPORTER + MESSAGE DE REMERCIEMENTS AUTOMATIQUE
   ========================================================================== */
function triggerSupportRedirect() {
  const banner = document.getElementById("thankYouBanner");
  banner.classList.add("visible");

  const supportSection = document.getElementById("support");
  supportSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function focusPaymentMethod(cardId) {
  triggerSupportRedirect();
  document.querySelectorAll(".payment-card").forEach((c) => c.classList.remove("highlight-card"));
  const target = document.getElementById(cardId);
  if (target) {
    target.classList.add("highlight-card");
    setTimeout(() => {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 250);
  }
}

/* ==========================================================================
   COPIE RAPIDE (EMAIL & NUMÉROS MONCASH / NATCASH / ZELLE)
   ========================================================================== */
function copyText(text, btnElement) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(translations[currentLang].toastCopied + text);
    if (btnElement) {
      const originalHTML = btnElement.innerHTML;
      btnElement.innerHTML = '<i class="fas fa-check"></i>';
      setTimeout(() => {
        btnElement.innerHTML = originalHTML;
      }, 1500);
    }
  });
}

function notifyDownload(title) {
  showToast(translations[currentLang].toastDownloading + title);
}

function showToast(message) {
  const toast = document.getElementById("toastNotification");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3200);
}

/* ==========================================================================
   LIGHTBOX APERÇU PLEIN ÉCRAN
   ========================================================================== */
function openLightbox(id) {
  const item = wallpapersData.find((w) => w.id === id);
  if (!item) return;

  const titleText = item.title[currentLang] || item.title.fr;
  document.getElementById("lightboxTitle").textContent = titleText;
  document.getElementById("lightboxMeta").textContent = item.resolution;
  document.getElementById("lightboxImg").src = item.file;
  document.getElementById("lightboxImg").alt = titleText;

  const dlBtn = document.getElementById("lightboxDownloadBtn");
  dlBtn.href = item.file;
  dlBtn.setAttribute("download", `AyitiZ-Salvador-${item.id}.jpg`);

  document.getElementById("lightboxModal").classList.add("open");
}

document.getElementById("lightboxClose").addEventListener("click", () => {
  document.getElementById("lightboxModal").classList.remove("open");
});

document.getElementById("lightboxModal").addEventListener("click", (e) => {
  if (e.target.id === "lightboxModal") {
    e.currentTarget.classList.remove("open");
  }
});

/* ==========================================================================
   SIDEBAR RESPONSIVE & INITIALISATION
   ========================================================================== */
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("sidebarOverlay");

document.getElementById("openSidebar").addEventListener("click", () => {
  sidebar.classList.add("open");
  overlay.classList.add("open");
});

function closeMenu() {
  sidebar.classList.remove("open");
  overlay.classList.remove("open");
}

document.getElementById("closeSidebar").addEventListener("click", closeMenu);
overlay.addEventListener("click", closeMenu);

document.querySelectorAll(".sidebar-nav .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".sidebar-nav .nav-link").forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
    closeMenu();
  });
});

document.getElementById("langSelect").addEventListener("change", (e) => {
  applyLanguage(e.target.value);
});

// Initialisation au chargement
document.addEventListener("DOMContentLoaded", () => {
  applyLanguage("fr");
});