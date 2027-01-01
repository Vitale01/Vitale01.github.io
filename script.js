const TRANSLATIONS = {
  it: {
    skip: "Salta al contenuto",
    "nav.about": "Profilo",
    "nav.projects": "Progetti",
    "nav.experience": "Esperienza",
    "nav.education": "Formazione",
    "nav.skills": "Competenze",
    "nav.contact": "Contatti",
    "nav.cv": "Scarica CV",
    "hero.badge": "Laurea Magistrale Cybersecurity (110/110 e lode) · Network & OT Security",
    "hero.subtitle": "Laureato magistrale in Cybersecurity con esperienza professionale nella sicurezza di rete (firewall policy, controllo accessi ed email security). Appassionato di sicurezza OT, protezione delle infrastrutture critiche, modellazione di attack graph con MITRE ATT&CK e sviluppo di applicazioni iOS privacy-first.",
    "hero.ctaCvIt": "Scarica CV (IT)",
    "hero.ctaCvEn": "Download CV (EN)",
    "hero.metric1": "Laurea Magistrale Cybersecurity",
    "hero.metric2": "Cisco FTD/FMC & Proofpoint",
    "hero.metric3": "Progetti Security & iOS",
    "about.kicker": "Chi sono",
    "about.title": "Profilo Professionale",
    "about.p1": "Sono un laureato magistrale in <strong>Cybersecurity (110/110 e lode)</strong> presso l'Università degli Studi di Salerno, con esperienza pratica nel settore della <strong>Network Security</strong> maturata in <em>Communication Valley Reply</em> a Milano.",
    "about.p2": "Durante la mia esperienza lavorativa mi sono occupato di gestione policy firewall e controllo accessi con <strong>Cisco FTD e Cisco FMC</strong>, amministrazione della sicurezza e-mail tramite <strong>Proofpoint Antispam</strong>, troubleshooting avanzato tramite CLI e analisi log, e gestione di flussi Incident/Problem/Service Request.",
    "about.p3": "Parallelamente alla sicurezza informatica, progetto e sviluppo applicazioni iOS e sistemi software orientati alla privacy e all'affidabilità — tra cui <strong>Morpis</strong> e <strong>Bado</strong> — unendo rigore ingegneristico, crittografia applicata ed esperienza utente curata.",
    "about.softTitle": "Competenze Trasversali",
    "about.soft1": "<strong>Lavoro di squadra e leadership:</strong> maturati in progetti universitari complessi, anche in ruoli di coordinamento.",
    "about.soft2": "<strong>Problem solving & Time management:</strong> consolidati sotto scadenze serrate e analisi di alert critici.",
    "about.interestsTitle": "Interessi",
    "about.interestsText": "Modding hardware PC (portatili e fissi, fin dall'infanzia), progettazione e stampa 3D, auto e moto, palestra.",
    "projects.kicker": "Lavori in evidenza",
    "projects.title": "Progetti Principali",
    "projects.desc": "Dalla ricerca accademica sulla prioritizzazione delle vulnerabilità tramite Attack Graph fino ad applicazioni iOS complete pubblicate e documentate su GitHub.",
    "proj.agvpe.tag": "Tesi Magistrale · Cybersecurity",
    "proj.agvpe.desc": "Motore di prioritizzazione delle vulnerabilità che integra dati CVE/NVD e tecniche MITRE ATT&CK all'interno di attack graph su Neo4j, valutando i percorsi di compromissione reali anziché il solo punteggio CVSS isolato.",
    "proj.agvpe.h1": "Modellazione di percorsi di attacco multi-step con astrazioni comportamentali dell'avversario.",
    "proj.agvpe.h2": "Stack: Python, Django, Neo4j (Graph Data Science), Cytoscape.js, Webpack.",
    "proj.viewRepo": "Repository GitHub",
    "proj.morpis.tag": "App Store · iOS & Watch",
    "proj.morpis.desc": "Applicazione iOS e Apple Watch dedicata al tracciamento di allenamenti, nutrizione e recupero fisico, progettata con architettura rigorosamente Privacy-First senza server centrali di terze parti.",
    "proj.morpis.h1": "Integrazione Apple HealthKit & Apple Watch (HR, RHR, HRV, sonno) per il calcolo del punteggio giornaliero di Readiness.",
    "proj.morpis.h2": "Sicurezza avanzata: crittografia AES-GCM 256-bit, Apple Keychain, Secure Enclave e sync su iCloud privato (CloudKit) + StoreKit 2.",
    "proj.morpis.site": "Supporto",
    "proj.bado.tag": "App Store · iOS Companion",
    "proj.bado.desc": "Assistente intelligente per la gestione dei veicoli su iOS: scadenze automatiche per bollo, revisione e assicurazione, scansione OCR dei documenti su dispositivo e AI Garage Copilot conversazionale.",
    "proj.bado.h1": "Scansione OCR on-device (fotocamera/PDF), registro manutenzione & rifornimenti e ricerca officine vicine.",
    "proj.bado.h2": "Architettura Local-First con sincronizzazione iCloud privata e piano Bado PRO (export PDF report).",
    "proj.bado.site": "Pagina App",
    "showcase.title": "Anteprima Live delle App iOS",
    "showcase.subtitle": "Scorri gli screenshot reali di Morpis e Bado oppure clicca un'immagine per ingrandirla.",
    "showcase.morpisSub": "Workout · Recovery · Nutrition",
    "showcase.badoSub": "Smart Garage · OCR · AI Copilot",
    "projects.academicTitle": "Altri Progetti Accademici & Security",
    "filter.all": "Tutti",
    "filter.security": "Security & IoT",
    "filter.software": "Software & Data",
    "proj.heap.desc": "Analisi ed exploitation di vulnerabilità legate alla gestione della memoria heap svolta durante il corso di Programmazione Sicura.",
    "proj.esp32.desc": "Sistema di controllo degli accessi su microcontrollore ESP32 basato su meccanismi di verifica decentralizzata tramite blockchain.",
    "proj.crimeminer.tag": "Tesi Triennale · Privato",
    "proj.crimeminer.desc": "Strumento di eJustice (repository privato) basato su Social Network Analysis per l'analisi dei dati di intercettazioni ambientali a supporto dei magistrati.",
    "proj.flight.desc": "Applicazione web per la gestione e l'interrogazione di dataset aeronautici con database NoSQL MongoDB (Progetto Basi di Dati II).",
    "proj.greenleaf.desc": "Applicazione dedicata all'adozione, al monitoraggio e alla gestione collaborativa di alberi e aree verdi.",
    "exp.kicker": "Percorso lavorativo",
    "exp.title": "Esperienze Professionali",
    "exp.milan": "Milano, Italia",
    "exp.reply1": "Gestione della sicurezza di rete, delle policy firewall e dei controlli di accesso con <strong>Cisco FTD</strong> e <strong>Cisco FMC</strong>.",
    "exp.reply2": "Amministrazione della sicurezza e-mail e mitigazione delle minacce con <strong>Proofpoint Antispam</strong>.",
    "exp.reply3": "Analisi e risoluzione di alert tecnici per ridurre i tempi di fermo e garantire la continuità dei sistemi.",
    "exp.reply4": "Troubleshooting avanzato e diagnostica dei sistemi tramite comandi CLI e analisi approfondita dei log.",
    "exp.reply5": "Gestione end-to-end di workflow Incident, Problem e Service Request su <strong>ServiceNow</strong>, <strong>Jira</strong> e <strong>HDA</strong>.",
    "exp.tutorTitle": "Tutor Privato — Java & MySQL",
    "exp.tutorOrg": "Attività indipendente",
    "exp.tutor1": "Lezioni di programmazione in Java e progettazione di basi di dati MySQL per studenti delle scuole superiori.",
    "exp.tutor2": "Supporto metodologico nella preparazione di esami tecnici e presentazioni orali.",
    "edu.kicker": "Formazione accademica",
    "edu.title": "Istruzione e Titoli",
    "edu.mscTitle": "Laurea Magistrale in Cybersecurity",
    "edu.unisa": "Università degli Studi di Salerno, Italia",
    "edu.mscGrade": "110/110 e lode",
    "edu.thesisLabel": "Tesi:",
    "edu.c1": "Cybersecurity & Infrastrutture Critiche",
    "edu.c2": "Programmazione Sicura (CTF)",
    "edu.c3": "Sicurezza dei Dati",
    "edu.c4": "Crittografia Moderna",
    "edu.c5": "Affidabilità dei Sistemi",
    "edu.c6": "Programmazione Concorrente su Cloud",
    "edu.bscTitle": "Laurea Triennale in Informatica",
    "edu.bscDesc": "Programmazione in C e Java, progettazione e gestione di database SQL, sviluppo web, reti di calcolatori, sistemi operativi, hardware e sviluppo Android.",
    "edu.hsTitle": "Diploma di Scuola Superiore",
    "skills.kicker": "Stack tecnico",
    "skills.title": "Competenze & Strumenti",
    "skills.secTitle": "Sicurezza & Reti",
    "skills.thesis": "Ricerca / Tesi",
    "skills.progTitle": "Programmazione & Database",
    "skills.adv": "Avanzato",
    "skills.inter": "Intermedio",
    "skills.base": "Base",
    "skills.toolsTitle": "Piattaforme & Lingue",
    "skills.langIt": "Italiano",
    "skills.native": "Madrelingua",
    "skills.langEn": "Inglese",
    "contact.kicker": "Curriculum & Contatti",
    "contact.title": "Scarica il CV o mettiamoci in contatto",
    "contact.desc": "Aperto a opportunità in ambito Cybersecurity, Network Security, OT Security e protezione delle infrastrutture critiche. Puoi scaricare il mio CV aggiornato in italiano o inglese oppure scrivermi direttamente.",
    "contact.dlIt": "Scarica CV Italiano (PDF)",
    "contact.dlEn": "Download English CV (PDF)",
    "contact.copy": "Copia",
    "contact.copied": "Email copiata negli appunti!",
    "contact.locLabel": "Base",
    "contact.locVal": "Italia (Milano / Salerno)",
    "footer.rights": "Tutti i diritti riservati."
  },
  en: {
    skip: "Skip to content",
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.education": "Education",
    "nav.skills": "Skills",
    "nav.contact": "Contact",
    "nav.cv": "Download CV",
    "hero.badge": "MSc Cybersecurity (110/110 cum laude) · Network & OT Security",
    "hero.subtitle": "Cybersecurity Master's graduate with professional experience in network security (firewall policies, access control, and email security). Focused on OT security, critical infrastructure protection, MITRE ATT&CK attack graph modeling, and privacy-first iOS engineering.",
    "hero.ctaCvIt": "Scarica CV (IT)",
    "hero.ctaCvEn": "Download CV (EN)",
    "hero.metric1": "MSc in Cybersecurity",
    "hero.metric2": "Cisco FTD/FMC & Proofpoint",
    "hero.metric3": "Security & iOS Projects",
    "about.kicker": "About me",
    "about.title": "Professional Profile",
    "about.p1": "I hold a <strong>Master's degree in Cybersecurity (110/110 with honors)</strong> from the University of Salerno, backed by hands-on <strong>Network Security</strong> experience at <em>Communication Valley Reply</em> in Milan.",
    "about.p2": "In my professional role I managed firewall policies and access controls with <strong>Cisco FTD and Cisco FMC</strong>, administered email threat protection via <strong>Proofpoint Antispam</strong>, performed CLI-based troubleshooting and log diagnostics, and handled Incident, Problem, and Service Request workflows.",
    "about.p3": "Alongside cybersecurity, I design and build privacy-first iOS applications and software systems — including <strong>Morpis</strong> and <strong>Bado</strong> — combining strong engineering discipline, applied cryptography, and thoughtful user experience.",
    "about.softTitle": "Soft Skills",
    "about.soft1": "<strong>Teamwork & leadership:</strong> developed across complex university group projects, including leading roles.",
    "about.soft2": "<strong>Problem solving & Time management:</strong> strengthened under strict deadlines and high-priority alert triage.",
    "about.interestsTitle": "Interests",
    "about.interestsText": "PC hardware modding (laptops & desktops, since childhood), 3D design and printing, cars and motorcycles, gym.",
    "projects.kicker": "Selected work",
    "projects.title": "Featured Projects",
    "projects.desc": "From academic research on attack graph vulnerability prioritization to full-featured iOS applications published and documented on GitHub.",
    "proj.agvpe.tag": "Master's Thesis · Cybersecurity",
    "proj.agvpe.desc": "Vulnerability prioritization engine integrating CVE/NVD data and MITRE ATT&CK techniques into Neo4j attack graphs to evaluate real-world compromise paths beyond isolated CVSS scores.",
    "proj.agvpe.h1": "Multi-step cyber attack path modeling using adversary behavior abstractions.",
    "proj.agvpe.h2": "Stack: Python, Django, Neo4j (Graph Data Science), Cytoscape.js, Webpack.",
    "proj.viewRepo": "GitHub Repository",
    "proj.morpis.tag": "App Store · iOS & Watch",
    "proj.morpis.desc": "iOS and Apple Watch workout, nutrition, and recovery tracker built around a strict Privacy-First architecture with zero third-party central servers.",
    "proj.morpis.h1": "Apple HealthKit & Apple Watch integration (HR, RHR, HRV, sleep analysis) for daily Readiness scoring.",
    "proj.morpis.h2": "Security-by-design: AES-GCM 256-bit encryption, Apple Keychain, Secure Enclave, private CloudKit iCloud sync & StoreKit 2.",
    "proj.morpis.site": "Support",
    "proj.bado.tag": "App Store · iOS Companion",
    "proj.bado.desc": "Smart vehicle management companion on iOS featuring automated deadlines for road tax, inspection, and insurance, on-device OCR document scanning, and a conversational AI Garage Copilot.",
    "proj.bado.h1": "On-device OCR scanning (camera/PDF), timestamped maintenance & fuel logs, and nearby workshop finder.",
    "proj.bado.h2": "Local-First architecture with private iCloud sync and Bado PRO PDF service report exports.",
    "proj.bado.site": "App Page",
    "showcase.title": "Live iOS App Previews",
    "showcase.subtitle": "Browse real screenshots of Morpis and Bado or click any screen to zoom in.",
    "showcase.morpisSub": "Workout · Recovery · Nutrition",
    "showcase.badoSub": "Smart Garage · OCR · AI Copilot",
    "projects.academicTitle": "Other Academic & Security Projects",
    "filter.all": "All",
    "filter.security": "Security & IoT",
    "filter.software": "Software & Data",
    "proj.heap.desc": "Heap memory vulnerability analysis and exploitation carried out during the Secure Programming course.",
    "proj.esp32.desc": "Decentralized access control system built on ESP32 microcontrollers leveraging blockchain verification.",
    "proj.crimeminer.tag": "Bachelor's Thesis · Private",
    "proj.crimeminer.desc": "Private eJustice Social Network Analysis tool designed to analyze wiretap data in support of judges and investigators.",
    "proj.flight.desc": "Data management web application backed by MongoDB for querying aviation datasets (Databases II project).",
    "proj.greenleaf.desc": "Tree adoption and collaborative green-area management application.",
    "exp.kicker": "Career",
    "exp.title": "Work Experience",
    "exp.milan": "Milan, Italy",
    "exp.reply1": "Managed network security, firewall policies, and access controls with <strong>Cisco FTD</strong> and <strong>Cisco FMC</strong>.",
    "exp.reply2": "Administered email security and mitigated messaging threats using <strong>Proofpoint Antispam</strong>.",
    "exp.reply3": "Investigated and resolved technical alerts to minimize downtime and keep critical systems available.",
    "exp.reply4": "Performed advanced troubleshooting and system diagnostics via CLI commands and deep log analysis.",
    "exp.reply5": "Handled Incident, Problem, and Service Request workflows across <strong>ServiceNow</strong>, <strong>Jira</strong>, and <strong>HDA</strong>.",
    "exp.tutorTitle": "Private Tutor — Java & MySQL",
    "exp.tutorOrg": "Independent",
    "exp.tutor1": "Taught Java programming and MySQL database design to high school students.",
    "exp.tutor2": "Supported students in preparing for technical exams and oral presentations.",
    "edu.kicker": "Academic background",
    "edu.title": "Education",
    "edu.mscTitle": "Master's Degree in Cybersecurity",
    "edu.unisa": "University of Salerno, Italy",
    "edu.mscGrade": "110/110 with honors",
    "edu.thesisLabel": "Thesis:",
    "edu.c1": "Cybersecurity & Critical Infrastructure",
    "edu.c2": "Secure Programming (CTF)",
    "edu.c3": "Data Security",
    "edu.c4": "Modern Cryptography",
    "edu.c5": "System Reliability",
    "edu.c6": "Concurrent & Parallel Cloud Programming",
    "edu.bscTitle": "Bachelor's Degree in Computer Science",
    "edu.bscDesc": "C and Java programming, SQL database design and management, web development, networking, operating systems, hardware, and Android development.",
    "edu.hsTitle": "High School Diploma",
    "skills.kicker": "Tech stack",
    "skills.title": "Skills & Tools",
    "skills.secTitle": "Security & Networking",
    "skills.thesis": "Research / Thesis",
    "skills.progTitle": "Programming & Databases",
    "skills.adv": "Advanced",
    "skills.inter": "Intermediate",
    "skills.base": "Basic",
    "skills.toolsTitle": "Platforms & Languages",
    "skills.langIt": "Italian",
    "skills.native": "Native",
    "skills.langEn": "English",
    "contact.kicker": "Resume & Contact",
    "contact.title": "Download my CV or get in touch",
    "contact.desc": "Open to Cybersecurity, Network Security, OT Security, and Critical Infrastructure Protection roles. Download my CV in English or Italian below, or reach out directly.",
    "contact.dlIt": "Scarica CV Italiano (PDF)",
    "contact.dlEn": "Download English CV (PDF)",
    "contact.copy": "Copy",
    "contact.copied": "Email copied to clipboard!",
    "contact.locLabel": "Location",
    "contact.locVal": "Italy (Milan / Salerno)",
    "footer.rights": "All rights reserved."
  }
};

const html = document.documentElement;
const langButtons = document.querySelectorAll(".lang-btn");
const themeToggle = document.getElementById("theme-toggle");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileNav = document.getElementById("mobile-nav");
const filterButtons = document.querySelectorAll(".filter-btn");
const academicCards = document.querySelectorAll(".academic-card");
const toast = document.getElementById("toast");

let currentLang = "it";

function applyLanguage(lang) {
  currentLang = TRANSLATIONS[lang] ? lang : "it";
  html.lang = currentLang;
  localStorage.setItem("portfolio_lang", currentLang);

  const dict = TRANSLATIONS[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  langButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });
}

function applyTheme(theme) {
  const next = theme === "light" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  localStorage.setItem("portfolio_theme", next);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), 2400);
}

// Language init
const savedLang = localStorage.getItem("portfolio_lang");
const defaultLang = savedLang || (navigator.language && navigator.language.toLowerCase().startsWith("en") ? "en" : "it");
applyLanguage(defaultLang);

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

// Theme init
const savedTheme = localStorage.getItem("portfolio_theme");
if (savedTheme) {
  applyTheme(savedTheme);
}

themeToggle.addEventListener("click", () => {
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
});

// Mobile menu
mobileMenuBtn.addEventListener("click", () => {
  const isOpen = !mobileNav.hidden;
  mobileNav.hidden = isOpen;
  mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.hidden = true;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

// Academic filter
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
    academicCards.forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !show);
    });
  });
});

// Copy email
document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const value = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      showToast(TRANSLATIONS[currentLang]["contact.copied"]);
    } catch {
      showToast(value);
    }
  });
});

// Dynamic year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// App Showcase Carousels & Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.getElementById("lightbox-close");

function openLightbox(src, alt) {
  if (!lightbox || !lightboxImg) return;
  lightboxImg.src = src;
  lightboxImg.alt = alt || "";
  lightbox.hidden = false;
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.hidden = true;
}

if (lightboxClose && lightbox) {
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });
}

document.querySelectorAll("[data-carousel]").forEach((card, cardIdx) => {
  const slides = card.querySelectorAll(".phone-slide");
  const dots = card.querySelectorAll(".dot");
  const counter = card.querySelector(".stage-counter");
  const prevBtn = card.querySelector(".stage-arrow.prev");
  const nextBtn = card.querySelector(".stage-arrow.next");
  let index = 0;
  let timer = null;

  function goTo(nextIndex) {
    index = (nextIndex + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === index));
    dots.forEach((d, i) => d.classList.toggle("active", i === index));
    if (counter) counter.textContent = `${index + 1} / ${slides.length}`;
  }

  function startAuto() {
    stopAuto();
    timer = setInterval(() => goTo(index + 1), 3400 + cardIdx * 500);
  }

  function stopAuto() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  if (prevBtn) prevBtn.addEventListener("click", () => { goTo(index - 1); startAuto(); });
  if (nextBtn) nextBtn.addEventListener("click", () => { goTo(index + 1); startAuto(); });
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      goTo(Number(dot.dataset.index || 0));
      startAuto();
    });
  });

  slides.forEach((slide) => {
    slide.addEventListener("click", () => openLightbox(slide.src, slide.alt));
  });

  card.addEventListener("mouseenter", stopAuto);
  card.addEventListener("mouseleave", startAuto);
  startAuto();
});
