/**
 * ==============================================================================
 * SCRIPT.JS — INVITATION DE MARIAGE D'ABDOUL AZIZ & KADIDIATA
 * ==============================================================================
 * Tous les textes, dates, contacts et options sont modifiables ci-dessous dans
 * l'objet CONFIG. Modifiez facilement les valeurs sans toucher au reste du code.
 * ==============================================================================
 */

// ==============================================================================
// 1. CONFIGURATION GLOBALE DU FAIRE-PART (MODIFIABLE ICI)
// ==============================================================================
const CONFIG = {
  // Prénoms et identité des mariés
  groom: {
    name: "Abdoul Aziz",
    fullName: "Abdoul Aziz Traoré",
    family: "Famille Traoré"
  },
  bride: {
    name: "Kadidiata",
    fullName: "Kadidiata Sogoré",
    family: "Famille Sogoré"
  },
  initials: "A & K",

  // Date et heure de l'événement
  // Note : Bamako est sur le fuseau horaire UTC/GMT (Z)
  eventDateISO: "2026-12-20T08:00:00Z",
  eventDateFormatted: "Dimanche 20 Décembre 2026",
  eventTimeFormatted: "à partir de 08h00",
  eventCity: "Lafiabougou, Bamako, Mali",

  // Verset coranique
  verse: {
    arabic: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
    text: "« Et parmi Ses signes, Il a créé pour vous des épouses parmi vous, afin que vous trouviez auprès d'elles tranquillité et Il a mis entre vous de l'amour et de la miséricorde. »",
    reference: "Sourate Ar-Roum, 30, 21"
  },

  // Phrases et formules solennelles
  invitationPhrase: "Nous avons la joie de vous inviter à notre mariage",
  closingFormula: "« Qu'Allah bénisse notre union et fasse de notre foyer un havre de paix et de bonheur. »",

  // Lieu de la célébration
  location: {
    title: "Lafiabougou, Bamako",
    subtitle: "Célébration dans les familles respectives des mariés",
    // Lien direct Google Maps (modifiez ce lien pour changer la localisation)
    mapsUrl: "https://maps.app.goo.gl/E4fRV92Nnu2j5933A"
  },

  // Coordonnées des familles (Optionnel : laissez vide pour masquer)
  familyTraore: {
    name: "Famille Traoré",
    badge: "Côté Marié",
    address: "Lafiabougou, Bamako",
    landmark: "Repère : Non loin de la mosquée de Lafiabougou"
  },
  familySogore: {
    name: "Famille Sogoré",
    badge: "Côté Mariée",
    address: "Lafiabougou, Bamako",
    landmark: "Repère : Côté marché de Lafiabougou"
  },

  // Contact et confirmation (RSVP)
  whatsapp: {
    phoneNumber: "+22391063883",
    displayNumber: "+223 91 06 38 83",
    message: "Bonjour, je confirme ma présence au mariage d'Abdoul Aziz & Kadidiata."
  },
  // Date limite pour répondre (Optionnel : laissez vide "" pour masquer)
  rsvpDeadline: "",

  // Hashtag du mariage (Optionnel : laissez vide "" pour masquer)
  hashtag: "#AzizEtKadidiata2026",

  // Dress code et palette de couleurs suggérées
  dressCode: {
    instruction: "Dress code : All Black. Nous vous invitons à venir entièrement vêtus de noir.",
    colors: [
      { name: "All Black", hex: "#000000" }
    ]
  },

  // Le programme de la journée
  // Laissez le tableau vide [] pour masquer la section Programme
  program: [
    {
      time: "08h00 – 10h00",
      title: "Photos en famille",
      description: "Séance de photos souvenirs avec les familles et les proches."
    },
    {
      time: "10h00 – 12h00",
      title: "Salutations chez les mariés",
      description: "Accueil des invités et salutations dans les familles des mariés."
    },
    {
      time: "13h00 – 14h00",
      title: "Déjeuner",
      description: "Partage d'un repas convivial en compagnie de nos proches."
    },
    {
      time: "16h00",
      title: "Fouroussiri à la mosquée",
      description: "Célébration du mariage religieux à la mosquée."
    }
  ],

  // Notre histoire / Frise chronologique
  // Laissez le tableau vide [] pour masquer la section Histoire
  story: [
    {
      date: "2023",
      title: "La Rencontre",
      description: "Une étincelle, des valeurs partagées et le début d'une complicité sincère sous le regard bienveillant du destin."
    },
    {
      date: "2025",
      title: "Les Fiançailles",
      description: "L'officialisation de nos sentiments et l'accord chaleureux de nos deux familles unies dans la joie."
    },
    {
      date: "20 Décembre 2026",
      title: "Notre Mariage",
      description: "Le début officiel de notre vie à deux par la grâce d'Allah, entourés de notre famille et de nos amis."
    }
  ],

  // Photos de la galerie
  // Remplaçables facilement par vos propres photos dans le dossier /photos
  gallery: [
    { src: "photos/mariage-blanc.jpg", caption: "Abdoul Aziz & Kadidiata, unis en blanc" },
    { src: "photos/tendresse.jpg", caption: "Complicité et tendresse" },
    { src: "photos/tradition-couple.jpg", caption: "Fiers de nos traditions" },
    { src: "photos/elegance.jpg", caption: "L'élégance du grand jour" },
    { src: "photos/regards.jpg", caption: "Regards partagés" },
    { src: "photos/alliance.jpg", caption: "L'alliance, promesse d'une vie" },
    { src: "photos/couple-studio.jpg", caption: "Vers un avenir commun" },
    { src: "photos/mariee-blanc.jpg", caption: "Kadidiata, radieuse" },
    { src: "photos/mariee-tradition.jpg", caption: "La beauté de nos racines" },
    { src: "photos/mariee-panier.jpg", caption: "Joie et fierté" },
    { src: "photos/marie-blanc.jpg", caption: "Abdoul Aziz, serein" },
    { src: "photos/marie-tradition.jpg", caption: "Abdoul Aziz en tenue traditionnelle" }
  ]
};


// ==============================================================================
// 2. INITIALISATION ET INJECTION DES DONNÉES DE CONFIG
// ==============================================================================
document.addEventListener("DOMContentLoaded", () => {
  initDOMContent();
  initEnvelopeInteraction();
  initCountdown();
  initCalendarGenerator();
  initGallery();
  initStoryTimeline();
  initProgramList();
  initDressCodePalette();
  initLocationAndFamilies();
  initRSVPLinks();
  initScrollAnimations();
  initModernEffects();
});

/**
 * Remplit les éléments textuels principaux à partir de CONFIG
 */
function initDOMContent() {
  // Prénoms du Hero
  const groomEl = document.getElementById("groomName");
  const brideEl = document.getElementById("brideName");
  if (groomEl) groomEl.textContent = CONFIG.groom.name;
  if (brideEl) brideEl.textContent = CONFIG.bride.name;

  // Verset coranique
  const verseTextEl = document.getElementById("verseText");
  const verseRefEl = document.getElementById("verseRef");
  if (verseTextEl) verseTextEl.textContent = CONFIG.verse.text;
  if (verseRefEl) verseRefEl.textContent = CONFIG.verse.reference;

  // Phrase d'invitation
  const invitationPhraseEl = document.getElementById("invitationPhrase");
  if (invitationPhraseEl) invitationPhraseEl.textContent = CONFIG.invitationPhrase;

  // Date et heure
  const dateEl = document.getElementById("eventDateFormatted");
  const timeEl = document.getElementById("eventTimeFormatted");
  const cityEl = document.getElementById("eventCityFormatted");
  if (dateEl) dateEl.textContent = CONFIG.eventDateFormatted;
  if (timeEl) timeEl.textContent = CONFIG.eventTimeFormatted;
  if (cityEl) cityEl.textContent = CONFIG.eventCity;

  // Formule de clôture
  const closingEl = document.getElementById("closingFormula");
  if (closingEl) closingEl.textContent = CONFIG.closingFormula;

  // Hashtag
  const hashtagWrapper = document.getElementById("footerHashtagWrapper");
  const hashtagLink = document.getElementById("footerHashtagLink");
  if (hashtagWrapper && hashtagLink) {
    if (CONFIG.hashtag && CONFIG.hashtag.trim() !== "") {
      hashtagLink.textContent = CONFIG.hashtag;
      hashtagLink.href = `https://www.instagram.com/explore/tags/${encodeURIComponent(CONFIG.hashtag.replace('#', ''))}/`;
    } else {
      hashtagWrapper.style.display = "none";
    }
  }

  // Date limite RSVP
  const rsvpDeadlineContainer = document.getElementById("rsvpDeadlineContainer");
  const rsvpDeadlineText = document.getElementById("rsvpDeadlineText");
  if (rsvpDeadlineContainer && rsvpDeadlineText) {
    if (CONFIG.rsvpDeadline && CONFIG.rsvpDeadline.trim() !== "") {
      rsvpDeadlineText.textContent = CONFIG.rsvpDeadline;
    } else {
      rsvpDeadlineContainer.style.display = "none";
    }
  }
}


// ==============================================================================
// 3. INTERACTION DE L'ENVELOPPE (OUVERTURE 3D ET TRANSITION)
// ==============================================================================
function initEnvelopeInteraction() {
  const envelopeScreen = document.getElementById("envelope-screen");
  const envelopeContainer = document.getElementById("envelopeContainer");
  const waxSeal = document.getElementById("openInvitationBtn");
  const openTextBtn = document.getElementById("openInvitationTextBtn");
  const mainContent = document.getElementById("main-content");
  const reopenBtn = document.getElementById("reopenEnvelopeBtn");

  if (!envelopeScreen || !mainContent) return;

  function openEnvelope() {
    if (envelopeContainer) {
      envelopeContainer.classList.add("opening");
    }
    launchGoldBurst();

    // Temporisation fluide pour laisser l'animation 3D du rabat et de la lettre se jouer
    setTimeout(() => {
      mainContent.classList.remove("is-hidden");
      envelopeScreen.classList.add("is-opened");

      // Révèle les premiers éléments du Hero
      triggerInitialHeroReveals();

      // Mémorise dans la session que l'invitation a été ouverte
      try {
        sessionStorage.setItem("invitation_opened", "true");
      } catch (e) {
        // En cas de navigation privée stricte
      }
    }, 750);
  }

  // Clic sur le cachet de cire ou sur le bouton
  if (waxSeal) waxSeal.addEventListener("click", openEnvelope);
  if (openTextBtn) openTextBtn.addEventListener("click", openEnvelope);

  // Vérification de l'URL pour ouverture directe en test/débogage (?opened=true)
  try {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("opened") === "true") {
      mainContent.classList.remove("is-hidden");
      envelopeScreen.classList.add("is-opened");
      triggerInitialHeroReveals();
    }
  } catch(e) {}

  // Bouton pour réafficher l'enveloppe à tout moment
  if (reopenBtn) {
    reopenBtn.addEventListener("click", () => {
      if (envelopeContainer) envelopeContainer.classList.remove("opening");
      envelopeScreen.classList.remove("is-opened");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/**
 * Force la révélation des éléments du haut de page dès l'ouverture
 */
function triggerInitialHeroReveals() {
  const heroReveals = document.querySelectorAll("#accueil .reveal-item");
  heroReveals.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add("is-revealed");
    }, 120 * index);
  });
}


// ==============================================================================
// 4. COMPTE À REBOURS DYNAMIQUE
// ==============================================================================
function initCountdown() {
  const daysEl = document.getElementById("cdDays");
  const hoursEl = document.getElementById("cdHours");
  const minutesEl = document.getElementById("cdMinutes");
  const secondsEl = document.getElementById("cdSeconds");
  const countdownWrapper = document.getElementById("countdownWrapper");

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  const targetDate = new Date(CONFIG.eventDateISO).getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      const heading = countdownWrapper.querySelector(".countdown-heading");
      if (heading) heading.textContent = "Le grand jour est arrivé !";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    setDigit(daysEl, days < 10 ? `0${days}` : `${days}`);
    setDigit(hoursEl, hours < 10 ? `0${hours}` : `${hours}`);
    setDigit(minutesEl, minutes < 10 ? `0${minutes}` : `${minutes}`);
    setDigit(secondsEl, seconds < 10 ? `0${seconds}` : `${seconds}`);
  }

  // Met à jour un chiffre et déclenche l'animation de bascule s'il change
  function setDigit(el, value) {
    if (el.textContent === value) return;
    el.textContent = value;
    el.classList.remove("tick");
    void el.offsetWidth;
    el.classList.add("tick");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}


// ==============================================================================
// 5. GÉNÉRATION DE FICHIER CALENDRIER (.ICS) POUR APPLE/GOOGLE/OUTLOOK
// ==============================================================================
function initCalendarGenerator() {
  const calendarBtn = document.getElementById("addToCalendarBtn");
  if (!calendarBtn) return;

  calendarBtn.addEventListener("click", () => {
    // Événement du 20/12/2026 de 08h00 à 18h00 (heure de Bamako = UTC)
    const icsEvent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Mariage Abdoul Aziz & Kadidiata//FR",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      "UID:mariage-aziz-kadidiata-20261220@bamako",
      "DTSTAMP:20261216T000000Z",
      "DTSTART:20261220T080000Z",
      "DTEND:20261220T180000Z",
      `SUMMARY:Mariage de ${CONFIG.groom.name} & ${CONFIG.bride.name}`,
      `DESCRIPTION:Mariage de ${CONFIG.groom.fullName} & ${CONFIG.bride.fullName}. Photos en famille 8h-10h, salutations 10h-12h, déjeuner 13h-14h, Fouroussiri à la mosquée 16h. Dress code : All Black.`,
      `LOCATION:${CONFIG.eventCity}`,
      "STATUS:CONFIRMED",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([icsEvent], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute("download", "mariage-abdoul-aziz-et-kadidiata.ics");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
}


// ==============================================================================
// 6. NOTRE HISTOIRE (TIMELINE DYNAMIQUE)
// ==============================================================================
function initStoryTimeline() {
  const storySection = document.getElementById("histoire");
  const timelineContainer = document.getElementById("storyTimeline");

  if (!storySection || !timelineContainer) return;

  // Si le tableau d'histoire est vide, masquer la section
  if (!CONFIG.story || CONFIG.story.length === 0) {
    storySection.style.display = "none";
    return;
  }

  timelineContainer.innerHTML = "";

  CONFIG.story.forEach((item) => {
    const itemEl = document.createElement("div");
    itemEl.className = "timeline-item reveal-item";

    itemEl.innerHTML = `
      <div class="timeline-dot" aria-hidden="true"></div>
      <div class="timeline-card">
        <span class="timeline-date">${item.date}</span>
        <h3 class="timeline-title">${item.title}</h3>
        <p class="timeline-desc">${item.description}</p>
      </div>
    `;

    timelineContainer.appendChild(itemEl);
  });
}


// ==============================================================================
// 7. GALERIE DE PHOTOS ET MODALE LIGHTBOX
// ==============================================================================
function initGallery() {
  const galleryGrid = document.getElementById("galleryGrid");
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");

  if (!galleryGrid || !CONFIG.gallery || CONFIG.gallery.length === 0) return;

  galleryGrid.innerHTML = "";

  CONFIG.gallery.forEach((photo, index) => {
    const card = document.createElement("div");
    card.className = "gallery-card reveal-item";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `Agrandir la photo : ${photo.caption}`);

    card.innerHTML = `
      <img src="${photo.src}" alt="${photo.caption}" loading="lazy" width="400" height="500" onerror="this.src='photos/couple.jpg'">
      <div class="gallery-overlay" aria-hidden="true">
        <span>Agrandir</span>
      </div>
    `;

    // Clic pour ouvrir la lightbox
    const openInLightbox = () => {
      if (lightboxImg && lightboxCaption && lightboxModal) {
        lightboxImg.src = photo.src;
        lightboxImg.alt = photo.caption;
        lightboxCaption.textContent = photo.caption;
        lightboxModal.removeAttribute("hidden");
        document.body.style.overflow = "hidden";
      }
    };

    card.addEventListener("click", openInLightbox);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openInLightbox();
      }
    });

    galleryGrid.appendChild(card);
  });

  // Fermeture de la lightbox
  function closeLightbox() {
    if (lightboxModal) {
      lightboxModal.setAttribute("hidden", "true");
      document.body.style.overflow = "";
    }
  }

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener("click", closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightboxModal && !lightboxModal.hasAttribute("hidden")) {
      closeLightbox();
    }
  });
}


// ==============================================================================
// 8. LE PROGRAMME DE LA JOURNÉE
// ==============================================================================
function initProgramList() {
  const programSection = document.getElementById("programme");
  const programContainer = document.getElementById("programList");

  if (!programSection || !programContainer) return;

  // Si le tableau est vide, masque la section
  if (!CONFIG.program || CONFIG.program.length === 0) {
    programSection.style.display = "none";
    return;
  }

  programContainer.innerHTML = "";

  CONFIG.program.forEach((item) => {
    const card = document.createElement("div");
    card.className = "program-card reveal-item";

    card.innerHTML = `
      ${item.time ? `<div class="program-time-badge">${item.time}</div>` : ""}
      <div class="program-details">
        <h3 class="program-event-title">${item.title}</h3>
        <p class="program-event-desc">${item.description}</p>
      </div>
    `;

    programContainer.appendChild(card);
  });
}


// ==============================================================================
// 9. LIEU, ITINÉRAIRE ET FAMILLES
// ==============================================================================
function initLocationAndFamilies() {
  // Titre et sous-titre
  const locTitle = document.getElementById("locationTitle");
  const locSub = document.getElementById("locationSubtitle");
  const mapsBtn = document.getElementById("mapsButton");

  if (locTitle) locTitle.textContent = CONFIG.location.title;
  if (locSub) locSub.textContent = CONFIG.location.subtitle;

  // Bouton Google Maps direct dans un nouvel onglet
  if (mapsBtn && CONFIG.location.mapsUrl) {
    mapsBtn.href = CONFIG.location.mapsUrl;
  }

  // Blocs Famille Traoré & Sogoré
  const cardTraore = document.getElementById("cardFamilyTraore");
  const cardSogore = document.getElementById("cardFamilySogore");
  const familiesContainer = document.getElementById("familiesContainer");

  let hasTraore = false;
  let hasSogore = false;

  if (CONFIG.familyTraore && CONFIG.familyTraore.name && cardTraore) {
    document.getElementById("family1Name").textContent = CONFIG.familyTraore.name;
    document.getElementById("family1Address").textContent = CONFIG.familyTraore.address;
    document.getElementById("family1Landmark").textContent = CONFIG.familyTraore.landmark;
    hasTraore = true;
  } else if (cardTraore) {
    cardTraore.style.display = "none";
  }

  if (CONFIG.familySogore && CONFIG.familySogore.name && cardSogore) {
    document.getElementById("family2Name").textContent = CONFIG.familySogore.name;
    document.getElementById("family2Address").textContent = CONFIG.familySogore.address;
    document.getElementById("family2Landmark").textContent = CONFIG.familySogore.landmark;
    hasSogore = true;
  } else if (cardSogore) {
    cardSogore.style.display = "none";
  }

  if (!hasTraore && !hasSogore && familiesContainer) {
    familiesContainer.style.display = "none";
  }
}


// ==============================================================================
// 10. DRESS CODE & PALETTE DE COULEURS
// ==============================================================================
function initDressCodePalette() {
  const dressSection = document.getElementById("tenue");
  const instructionEl = document.getElementById("dresscodeInstruction");
  const paletteEl = document.getElementById("colorPalette");

  if (!dressSection || !paletteEl) return;

  if (!CONFIG.dressCode || !CONFIG.dressCode.colors || CONFIG.dressCode.colors.length === 0) {
    dressSection.style.display = "none";
    return;
  }

  if (instructionEl && CONFIG.dressCode.instruction) {
    instructionEl.textContent = CONFIG.dressCode.instruction;
  }

  paletteEl.innerHTML = "";

  CONFIG.dressCode.colors.forEach((c) => {
    const swatch = document.createElement("div");
    swatch.className = "color-swatch-item";

    swatch.innerHTML = `
      <div class="color-circle" style="background-color: ${c.hex};" title="${c.name} (${c.hex})" aria-label="${c.name}"></div>
      <span class="color-swatch-name">${c.name}</span>
      <span class="color-swatch-hex">${c.hex}</span>
    `;

    paletteEl.appendChild(swatch);
  });
}


// ==============================================================================
// 11. CONFIRMATION DE PRÉSENCE (WHATSAPP ET APPEL TÉLÉPHONIQUE)
// ==============================================================================
function initRSVPLinks() {
  const whatsappBtn = document.getElementById("whatsappButton");
  const callBtn = document.getElementById("callButton");
  const callLabel = document.getElementById("callButtonLabel");

  if (!CONFIG.whatsapp) return;

  const rawPhone = CONFIG.whatsapp.phoneNumber.replace(/[^\d+]/g, "");
  const cleanPhoneForWa = rawPhone.replace("+", "");

  // Lien WhatsApp officiel avec message pré-rempli
  if (whatsappBtn) {
    const encodedMsg = encodeURIComponent(CONFIG.whatsapp.message);
    whatsappBtn.href = `https://wa.me/${cleanPhoneForWa}?text=${encodedMsg}`;
  }

  // Bouton Appel direct
  if (callBtn) {
    callBtn.href = `tel:${rawPhone}`;
    if (callLabel && CONFIG.whatsapp.displayNumber) {
      callLabel.textContent = `Appeler (${CONFIG.whatsapp.displayNumber})`;
    }
  }
}


// ==============================================================================
// 12. ANIMATIONS AU DÉFILEMENT (SCROLL REVEAL & ACCESSIBILITÉ)
// ==============================================================================
function initScrollAnimations() {
  // Si l'utilisateur a demandé à réduire les mouvements
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    document.querySelectorAll(".reveal-item").forEach((el) => {
      el.classList.add("is-revealed");
    });
    return;
  }

  // Découpage dynamique des titres de section pour une apparition mot par mot
  const titlesToSplit = document.querySelectorAll(".section-title");
  titlesToSplit.forEach((title) => {
    const text = title.textContent.trim();
    if (!text || title.children.length > 0) return;

    const words = text.split(" ");
    title.innerHTML = words
      .map((word, i) => `<span class="word-span" style="transition-delay: ${i * 0.08}s">${word}</span>`)
      .join(" ");
  });

  // IntersectionObserver pour déclencher l'apparition douce
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  document.querySelectorAll(".reveal-item").forEach((el) => {
    observer.observe(el);
  });
}


// ==============================================================================
// 13. EFFETS MODERNES : poussière d'or, progression, 3D, confettis dorés
// ==============================================================================
const MOTION_OK = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function initModernEffects() {
  if (!MOTION_OK) return;
  initScrollProgress();
  initGoldDust(document.body, 38);
  const envelopeScreen = document.getElementById("envelope-screen");
  if (envelopeScreen) initGoldDust(envelopeScreen, 26);
  initTiltCards();
}

/** Barre dorée indiquant la progression de lecture */
function initScrollProgress() {
  const bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  let ticking = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

/** Particules dorées qui flottent doucement (canvas léger, en pause hors écran) */
function initGoldDust(host, count) {
  const canvas = document.createElement("canvas");
  canvas.className = "gold-dust-canvas";
  canvas.setAttribute("aria-hidden", "true");
  host.insertBefore(canvas, host.firstChild);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const isSmall = window.innerWidth < 600;
  const total = isSmall ? Math.round(count * 0.6) : count;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = 0, h = 0, particles = [], running = true, rafId = null;

  function resize() {
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makeParticle(randomY) {
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : h + 10,
      r: 0.8 + Math.random() * 2.2,
      vy: 0.15 + Math.random() * 0.45,
      vx: (Math.random() - 0.5) * 0.25,
      phase: Math.random() * Math.PI * 2,
      speed: 0.01 + Math.random() * 0.02,
      hue: Math.random() < 0.5 ? "201,162,39" : "232,207,124"
    };
  }

  resize();
  for (let i = 0; i < total; i++) particles.push(makeParticle(true));
  window.addEventListener("resize", resize);

  function frame() {
    if (!running) return;
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.phase += p.speed;
      p.y -= p.vy;
      p.x += p.vx + Math.sin(p.phase) * 0.3;
      if (p.y < -10 || p.x < -10 || p.x > w + 10) Object.assign(p, makeParticle(false));
      const alpha = 0.25 + (Math.sin(p.phase * 2) + 1) * 0.3;
      ctx.beginPath();
      ctx.fillStyle = `rgba(${p.hue},${alpha.toFixed(2)})`;
      ctx.shadowColor = `rgba(${p.hue},0.8)`;
      ctx.shadowBlur = p.r * 4;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    rafId = requestAnimationFrame(frame);
  }

  function setRunning(on) {
    if (on === running) return;
    running = on;
    if (on) rafId = requestAnimationFrame(frame);
    else if (rafId) cancelAnimationFrame(rafId);
  }

  document.addEventListener("visibilitychange", () => setRunning(!document.hidden && isHostVisible()));
  function isHostVisible() {
    return !(host.id === "envelope-screen" && host.classList.contains("is-opened"));
  }
  // Arrête la poussière de l'enveloppe une fois celle-ci ouverte
  if (host.id === "envelope-screen") {
    new MutationObserver(() => setRunning(!document.hidden && isHostVisible()))
      .observe(host, { attributes: true, attributeFilter: ["class"] });
  }
  running = false;
  setRunning(isHostVisible());
}

/** Légère inclinaison 3D des cartes au survol (ordinateur) */
function initTiltCards() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const cards = document.querySelectorAll(".gallery-card, .program-card, .family-card, .afterparty-card, .dresscode-card, .rsvp-card, .location-card");
  cards.forEach((card) => {
    card.classList.add("tilt-card");
    card.addEventListener("pointermove", (e) => {
      if (!card.classList.contains("is-revealed") && card.classList.contains("reveal-item")) return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const strength = rect.width > 400 ? 4 : 8;
      card.classList.add("is-tilting");
      card.style.transform = `perspective(900px) rotateX(${(-py * strength).toFixed(2)}deg) rotateY(${(px * strength).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.classList.remove("is-tilting");
      card.style.transform = "";
    });
  });
}

/** Éclat de confettis dorés quand l'enveloppe s'ouvre */
function launchGoldBurst() {
  if (!MOTION_OK) return;
  const layer = document.createElement("div");
  layer.className = "gold-burst";
  layer.setAttribute("aria-hidden", "true");
  const colors = ["#C9A227", "#E8CF7C", "#F7E4A6", "#987615", "#FFFFFF"];
  const n = window.innerWidth < 600 ? 50 : 80;
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");
    const angle = Math.random() * Math.PI * 2;
    const dist = 120 + Math.random() * Math.max(window.innerWidth, window.innerHeight) * 0.55;
    s.style.setProperty("--x", `${Math.cos(angle) * dist}px`);
    s.style.setProperty("--y", `${Math.sin(angle) * dist + 80}px`);
    s.style.setProperty("--r", `${Math.round(Math.random() * 720 - 360)}deg`);
    s.style.setProperty("--s", `${6 + Math.random() * 8}px`);
    s.style.setProperty("--d", `${1.2 + Math.random() * 1}s`);
    s.style.setProperty("--c", colors[i % colors.length]);
    layer.appendChild(s);
  }
  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 2600);
}
