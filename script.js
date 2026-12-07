/* ==========================================================================
   Portfolio BTS SIO SISR — Interactions JavaScript (Vanilla JS)
   1. Menu burger mobile
   2. Détection fiable de la section active au scroll (getBoundingClientRect <= 120)
   3. Onglets interactifs (Épreuve E6 & Veille Technologique / Juridique)
   4. Modale détaillée des Ateliers Professionnels (A1–A4)
   5. Modale de synthèse des articles de Veille (Technologique & Juridique)
   6. Validation et envoi côté navigateur du formulaire de contact
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  /* ------------------------------------------------------------------------
     1. MENU BURGER MOBILE
     ------------------------------------------------------------------------ */
  const burgerBtn = document.getElementById("burger-btn");
  const mainNav = document.getElementById("main-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  function closeMobileMenu() {
    if (!burgerBtn || !mainNav) return;
    burgerBtn.classList.remove("is-open");
    mainNav.classList.remove("is-open");
    burgerBtn.setAttribute("aria-expanded", "false");
    burgerBtn.setAttribute("aria-label", "Ouvrir le menu de navigation");
  }

  if (burgerBtn && mainNav) {
    burgerBtn.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("is-open");
      burgerBtn.classList.toggle("is-open", isOpen);
      burgerBtn.setAttribute("aria-expanded", String(isOpen));
      burgerBtn.setAttribute(
        "aria-label",
        isOpen ? "Fermer le menu de navigation" : "Ouvrir le menu de navigation"
      );
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", closeMobileMenu);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 980) {
        closeMobileMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. SCROLLSPY FIABLE BASÉ SUR getBoundingClientRect().top <= 120
     Liste ordonnée exacte des 7 sections du synoptique officiel
     ------------------------------------------------------------------------ */
  const sectionIds = [
    "accueil",
    "certifications",
    "epreuves",
    "ateliers",
    "veille",
    "competences",
    "contact"
  ];

  const orderedSections = sectionIds
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);

  function setActiveNavLink(activeId) {
    navLinks.forEach(function (link) {
      const isMatch = link.getAttribute("data-section") === activeId;
      link.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function updateActiveSectionOnScroll() {
    if (orderedSections.length === 0) return;

    // En tout bas de page, activer la dernière section (#contact)
    const atPageBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20;
    if (atPageBottom) {
      setActiveNavLink(orderedSections[orderedSections.length - 1].id);
      return;
    }

    let currentId = orderedSections[0].id;
    orderedSections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= 120) {
        currentId = section.id;
      }
    });

    setActiveNavLink(currentId);
  }

  let scrollTicking = false;
  window.addEventListener(
    "scroll",
    function () {
      if (!scrollTicking) {
        window.requestAnimationFrame(function () {
          updateActiveSectionOnScroll();
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    },
    { passive: true }
  );

  updateActiveSectionOnScroll();

  /* ------------------------------------------------------------------------
     3. ONGLETS INTERACTIFS (ÉPREUVE E6 & VEILLE TECH / JURIDIQUE)
     ------------------------------------------------------------------------ */
  const allTabButtons = document.querySelectorAll(".tab-btn[data-tab-group]");

  allTabButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const group = button.getAttribute("data-tab-group");
      const targetKey = button.getAttribute("data-tab");

      const groupButtons = document.querySelectorAll(
        '.tab-btn[data-tab-group="' + group + '"]'
      );
      const groupPanels = document.querySelectorAll(
        '.tab-panel[data-panel-group="' + group + '"]'
      );

      groupButtons.forEach(function (btn) {
        const isSelected = btn === button;
        btn.classList.toggle("active", isSelected);
        btn.setAttribute("aria-selected", String(isSelected));
      });

      groupPanels.forEach(function (panel) {
        panel.hidden = panel.id !== "panel-" + targetKey;
      });
    });
  });

  /* ------------------------------------------------------------------------
     4. MODALE DÉTAILLÉE DES ATELIERS PROFESSIONNELS (A1–A4)
     ------------------------------------------------------------------------ */
  const ateliersData = {
    a1: {
      code: "Atelier A1 • Systèmes & Annuaire",
      title: "Projet AD (Active Directory)",
      context:
        "Déploiement d'un annuaire d'entreprise centralisé sous Windows Server afin d'administrer efficacement les postes clients, les identités utilisateurs et les politiques de sécurité d'une PME.",
      tasks: [
        "Installation et promotion d'un contrôleur de domaine Windows Server avec le rôle AD DS.",
        "Structuration logique de l'annuaire en Unités d'Organisation (UO) par service.",
        "Création des comptes utilisateurs, groupes de sécurité (méthode AGDLP) et profils.",
        "Déploiement de stratégies de groupe (GPO) : politique de mots de passe, lecteurs réseau et restrictions postes.",
        "Configuration et validation des services DNS et DHCP associés au domaine."
      ],
      tech: ["Windows Server", "Active Directory (AD DS)", "GPO", "DNS", "DHCP", "PowerShell"],
      pdf: "./docs/atelier-a1-ad.pdf",
      downloadName: "Atelier-A1-Projet-Active-Directory-Mathieu-Kaysavuk.pdf"
    },
    a2: {
      code: "Atelier A2 • Gestion de parc & Support",
      title: "Projet GLPI",
      context:
        "Mise en œuvre d'un outil centralisé de gestion de parc informatique et d'assistance utilisateurs (ITSM) permettant de tracer les actifs matériels/logiciels et de structurer le support N1/N2.",
      tasks: [
        "Installation et paramétrage de la plateforme GLPI avec base de données dédiée.",
        "Mise en place de l'inventaire automatisé des postes Windows/Linux et équipements réseau.",
        "Configuration des catégories de tickets, groupes de techniciens et cycle de vie des incidents N1/N2.",
        "Définition des niveaux de service (SLA) et règles d'escalade automatique.",
        "Rédaction et publication de procédures dans la base de connaissances interne."
      ],
      tech: ["GLPI", "Inventaire automatisé", "Ticketing N1/N2", "SLA", "MySQL", "Procédures IT"],
      pdf: "./docs/atelier-a2-glpi.pdf",
      downloadName: "Atelier-A2-Projet-GLPI-Mathieu-Kaysavuk.pdf"
    },
    a3: {
      code: "Atelier A3 • Cybersécurité PME",
      title: "Projet Cyber",
      context:
        "Évaluation des risques cyber et mise en place d'un plan de sécurisation réaliste adapté à une infrastructure informatique de PME (serveurs Windows, réseau local et sauvegardes).",
      tasks: [
        "Identification des biens essentiels, menaces et scénarios de risque selon l'approche EBIOS RM.",
        "Durcissement des accès Windows Server / Active Directory et application du principe du moindre privilège.",
        "Définition de règles de filtrage pare-feu et isolement des flux d'administration.",
        "Mise en œuvre et vérification d'une stratégie de sauvegarde 3-2-1 résistante aux ransomwares.",
        "Rédaction d'une charte de bonnes pratiques et fiches réflexes en cas d'incident."
      ],
      tech: ["EBIOS RM", "Durcissement Windows", "Pare-feu / Filtrage", "Moindre privilège", "Sauvegarde 3-2-1", "ANSSI"],
      pdf: "./docs/atelier-a3-cyber.pdf",
      downloadName: "Atelier-A3-Projet-Cyber-Mathieu-Kaysavuk.pdf"
    },
    a4: {
      code: "Atelier A4 • Réseaux d'entreprise",
      title: "Projet Cisco",
      context:
        "Conception, adressage et déploiement d'une architecture réseau d'entreprise segmentée sur équipements Cisco afin de séparer les services et garantir un routage fiable.",
      tasks: [
        "Élaboration du plan d'adressage IPv4 optimisé avec découpage en sous-réseaux (VLSM).",
        "Création et affectation des VLANs sur commutateurs Cisco, configuration des liaisons Trunk 802.1Q.",
        "Mise en place du routage Inter-VLAN et configuration de protocoles de routage (Statique, RIPv2 et OSPF).",
        "Configuration des services DHCP et traduction d'adresses NAT/PAT vers l'extérieur.",
        "Batterie complète de tests de connectivité (ping, traceroute, vérification des tables de routage et baux DHCP)."
      ],
      tech: ["Cisco IOS (CLI)", "IPv4 / VLSM", "VLAN", "Trunk 802.1Q", "Statique / RIPv2 / OSPF", "NAT / PAT"],
      pdf: "./docs/doc-vlan-routage.pdf",
      downloadName: "Atelier-A4-Projet-Cisco-VLAN-Routage-Mathieu-Kaysavuk.pdf"
    }
  };

  const atelierModal = document.getElementById("atelier-modal");
  const atelierCode = document.getElementById("atelier-modal-code");
  const atelierTitle = document.getElementById("atelier-modal-title");
  const atelierContext = document.getElementById("atelier-modal-context");
  const atelierTasks = document.getElementById("atelier-modal-tasks");
  const atelierTech = document.getElementById("atelier-modal-tech");
  const atelierOpenLink = document.getElementById("atelier-modal-open");
  const atelierDownloadLink = document.getElementById("atelier-modal-download");
  const closeAtelierTop = document.getElementById("close-atelier-modal");
  const closeAtelierBottom = document.getElementById("close-atelier-modal-btn");
  const atelierCards = document.querySelectorAll(".atelier-card[data-atelier]");

  let lastFocusElement = null;

  function openAtelierModal(key, triggerEl) {
    const item = ateliersData[key];
    if (!item || !atelierModal) return;

    lastFocusElement = triggerEl;
    if (atelierCode) atelierCode.textContent = item.code;
    if (atelierTitle) atelierTitle.textContent = item.title;
    if (atelierContext) atelierContext.textContent = item.context;

    if (atelierTasks) {
      atelierTasks.innerHTML = "";
      item.tasks.forEach(function (taskText) {
        const li = document.createElement("li");
        li.textContent = taskText;
        atelierTasks.appendChild(li);
      });
    }

    if (atelierTech) {
      atelierTech.innerHTML = "";
      item.tech.forEach(function (techLabel) {
        const span = document.createElement("span");
        span.className = "tech-badge";
        span.textContent = techLabel;
        atelierTech.appendChild(span);
      });
    }

    if (atelierOpenLink) atelierOpenLink.href = item.pdf;
    if (atelierDownloadLink) {
      atelierDownloadLink.href = item.pdf;
      atelierDownloadLink.setAttribute("download", item.downloadName);
    }

    atelierModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeAtelierTop) closeAtelierTop.focus();
  }

  function closeAtelierModal() {
    if (!atelierModal || atelierModal.hidden) return;
    atelierModal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusElement) {
      lastFocusElement.focus();
      lastFocusElement = null;
    }
  }

  atelierCards.forEach(function (card) {
    card.addEventListener("click", function () {
      openAtelierModal(card.getAttribute("data-atelier"), card);
    });
    card.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openAtelierModal(card.getAttribute("data-atelier"), card);
      }
    });
  });

  if (closeAtelierTop) closeAtelierTop.addEventListener("click", closeAtelierModal);
  if (closeAtelierBottom) closeAtelierBottom.addEventListener("click", closeAtelierModal);
  if (atelierModal) {
    atelierModal.addEventListener("click", function (event) {
      if (event.target === atelierModal) closeAtelierModal();
    });
  }

  /* ------------------------------------------------------------------------
     5. MODALE DE SYNTHÈSE — VEILLE TECHNOLOGIQUE & JURIDIQUE
     ------------------------------------------------------------------------ */
  const veilleArticles = {
    "certfr-win": {
      meta: "Veille Technologique • CERT-FR • Octobre 2026",
      title: "Failles critiques Windows Server : patch management et durcissement Active Directory",
      summary:
        "Les avis publiés par le CERT-FR en 2026 confirment que les contrôleurs de domaine Windows Server et services exposés (SMB, Kerberos, RDP) restent la cible principale des attaquants en PME. La priorité repose sur une politique de mise à jour mensuelle rigoureuse (patch management), la désactivation des protocoles obsolètes et la séparation stricte entre comptes utilisateurs et comptes d'administration. Le suivi des journaux d'événements et la réduction des privilèges AD permettent de contenir rapidement toute tentative d'élévation de privilèges."
    },
    "itconnect-321": {
      meta: "Veille Technologique • IT-Connect • Septembre 2026",
      title: "Sauvegarde 3-2-1 immuable : protéger ses données contre les ransomwares modernes",
      summary:
        "Face aux ransomwares capables de chiffrer les partages réseau et les dépôts de sauvegarde en ligne, IT-Connect souligne la nécessité de faire évoluer la règle 3-2-1 (3 copies, 2 supports distincts, 1 copie hors site) vers des sauvegardes immuables ou déconnectées (air-gap). En empêchant toute modification ou suppression pendant la durée de rétention, même avec un compte administrateur compromis, l'entreprise sécurise son plan de reprise d'activité. Des tests réguliers de restauration complète garantissent enfin l'intégrité réelle des archives."
    },
    "anssi-hygiene": {
      meta: "Veille Technologique • ANSSI • Juillet 2026",
      title: "Guide d'hygiène informatique PME : mesures prioritaires sur le réseau et les postes",
      summary:
        "Le guide d'hygiène informatique de l'ANSSI propose aux PME un socle pragmatique et progressif pour réduire drastiquement les risques d'intrusion. Parmi les actions les plus efficaces figurent l'inventaire à jour du parc matériel/logiciel, la segmentation réseau par VLAN afin d'isoler l'administration des postes bureautiques, l'activation de l'authentification multifacteur (MFA) sur les accès distants et l'application du moindre privilège sur les postes Windows. Ces fondamentaux constituent la première ligne de défense d'une infrastructure résiliente."
    },
    "cnil-72h": {
      meta: "Veille Juridique • CNIL • 2026",
      title: "Notification de violation de données sous 72h à la CNIL",
      summary:
        "En vertu de l'article 33 du RGPD, toute organisation victime d'une violation de données personnelles (cyberattaque, ransomware, fuite ou perte de support) doit notifier la CNIL dans un délai maximal de 72 heures après en avoir pris connaissance, dès lors qu'il existe un risque pour les droits et libertés des personnes. La déclaration précise la nature de l'incident, le volume de données concernées, les conséquences probables et les mesures correctives engagées. En cas de risque élevé, les personnes concernées doivent également être informées directement."
    },
    "rgpd-art32": {
      meta: "Veille Juridique • CNIL / Légifrance • 2026",
      title: "Sécurisation des données personnelles : obligations de l'article 32 du RGPD",
      summary:
        "L'article 32 du RGPD impose aux responsables de traitement et sous-traitants de mettre en œuvre des mesures techniques et organisationnelles appropriées afin de garantir un niveau de sécurité adapté au risque. Concrètement pour un administrateur SISR, cela se traduit par le chiffrement des données sensibles, la gestion stricte des droits d'accès (NTFS/AD), la confidentialité et l'intégrité des systèmes, ainsi que la capacité à rétablir la disponibilité des données dans des délais appropriés grâce à une politique de sauvegarde testée."
    },
    "cnil-sanctions": {
      meta: "Veille Juridique • CNIL • 2026",
      title: "Sanctions CNIL 2026 contre les PME pour défaut de sécurité et mots de passe faibles",
      summary:
        "Les décisions de sanction publiées par la CNIL rappellent que les PME ne sont pas épargnées par les contrôles suite à une plainte ou une violation de données. Les manquements les plus fréquemment sanctionnés concernent l'absence de politique robuste de mots de passe, le partage de comptes génériques sans traçabilité, l'absence de mises à jour critiques ou des droits d'accès trop permissifs. Mettre en place des GPO strictes, une journalisation des accès et des sauvegardes régulières protège l'entreprise à la fois techniquement et juridiquement."
    }
  };

  const veilleModal = document.getElementById("veille-modal");
  const veilleModalMeta = document.getElementById("veille-modal-meta");
  const veilleModalTitle = document.getElementById("veille-modal-title");
  const veilleModalContent = document.getElementById("veille-modal-content");
  const closeVeilleTop = document.getElementById("close-veille-modal");
  const closeVeilleBottom = document.getElementById("close-veille-modal-btn");
  const articleButtons = document.querySelectorAll(".article-btn[data-article]");

  function openVeilleModal(articleKey, triggerEl) {
    const data = veilleArticles[articleKey];
    if (!data || !veilleModal) return;

    lastFocusElement = triggerEl;
    if (veilleModalMeta) veilleModalMeta.textContent = data.meta;
    if (veilleModalTitle) veilleModalTitle.textContent = data.title;
    if (veilleModalContent) veilleModalContent.textContent = data.summary;

    veilleModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeVeilleTop) closeVeilleTop.focus();
  }

  function closeVeilleModal() {
    if (!veilleModal || veilleModal.hidden) return;
    veilleModal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusElement) {
      lastFocusElement.focus();
      lastFocusElement = null;
    }
  }

  articleButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      openVeilleModal(button.getAttribute("data-article"), button);
    });
  });

  if (closeVeilleTop) closeVeilleTop.addEventListener("click", closeVeilleModal);
  if (closeVeilleBottom) closeVeilleBottom.addEventListener("click", closeVeilleModal);
  if (veilleModal) {
    veilleModal.addEventListener("click", function (event) {
      if (event.target === veilleModal) closeVeilleModal();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeAtelierModal();
      closeVeilleModal();
      closeMobileMenu();
    }
  });

  /* ------------------------------------------------------------------------
     6. FORMULAIRE DE CONTACT (VALIDATION CÔTÉ NAVIGATEUR)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  const contactError = document.getElementById("contact-error");
  const contactSuccess = document.getElementById("contact-success");

  if (contactForm && contactError && contactSuccess) {
    const fields = [
      { id: "nom", label: "Nom" },
      { id: "prenom", label: "Prénom" },
      { id: "email", label: "Email" },
      { id: "message", label: "Message" }
    ];

    fields.forEach(function (field) {
      const input = document.getElementById(field.id);
      if (input) {
        input.addEventListener("input", function () {
          input.classList.remove("is-invalid");
        });
      }
    });

    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const invalidLabels = [];
      let firstInvalid = null;

      fields.forEach(function (field) {
        const input = document.getElementById(field.id);
        if (!input) return;

        const value = input.value.trim();
        let isValid = value.length > 0;

        if (field.id === "email" && isValid) {
          isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        }

        if (!isValid) {
          input.classList.add("is-invalid");
          invalidLabels.push(field.label);
          if (!firstInvalid) firstInvalid = input;
        } else {
          input.classList.remove("is-invalid");
        }
      });

      if (invalidLabels.length > 0) {
        contactSuccess.hidden = true;
        contactError.textContent =
          "Veuillez renseigner correctement les champs suivants : " +
          invalidLabels.join(", ") +
          ".";
        contactError.hidden = false;
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      contactError.hidden = true;
      contactSuccess.hidden = false;
      contactForm.reset();
    });
  }
});
