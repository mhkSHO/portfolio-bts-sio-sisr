/* ==========================================================================
   Portfolio BTS SIO SISR — Interactions JavaScript (Vanilla JS)
   1. Menu burger mobile
   2. Mise à jour propre de l'onglet actif au scroll (ScrollSpy)
   3. Onglets interactifs Épreuve E6 (Réseau / Système)
   4. Modale de synthèse des articles de veille technologique
   5. Validation et envoi côté navigateur du formulaire de contact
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
      if (window.innerWidth > 1180) {
        closeMobileMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. MISE À JOUR DE L'ONGLET ACTIF AU SCROLL (SCROLLSPY)
     ------------------------------------------------------------------------ */
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  function setActiveNavLink(sectionId) {
    navLinks.forEach(function (link) {
      const isMatch = link.getAttribute("data-section") === sectionId;
      link.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function updateActiveSectionOnScroll() {
    if (sections.length === 0) return;

    // Si l'utilisateur atteint le bas de page, activer la dernière section (#contact)
    const scrollBottom = window.innerHeight + window.scrollY;
    const pageHeight = document.documentElement.scrollHeight;
    if (scrollBottom >= pageHeight - 20) {
      setActiveNavLink(sections[sections.length - 1].id);
      return;
    }

    let currentId = sections[0].id;

    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= 130) {
        currentId = section.id;
      }
    });

    setActiveNavLink(currentId);
  }

  const siteHeader = document.getElementById("top-header");
  const scrollProgress = document.getElementById("scroll-progress");

  function updateScrollDecorations() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;

    // Navbar glassmorphism lumineuse dès qu'on scrolle
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", scrollTop > 16);
    }

    // Barre de progression de lecture cyan en haut de fenêtre
    if (scrollProgress) {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(Math.max(scrollTop / scrollable, 0), 1) : 0;
      scrollProgress.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    }
  }

  let scrollTicking = false;
  window.addEventListener(
    "scroll",
    function () {
      if (!scrollTicking) {
        window.requestAnimationFrame(function () {
          updateActiveSectionOnScroll();
          updateScrollDecorations();
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    },
    { passive: true }
  );

  // Initialisation au chargement
  updateActiveSectionOnScroll();
  updateScrollDecorations();

  /* ------------------------------------------------------------------------
     3. ONGLETS INTERACTIFS (ÉPREUVE E6 & VEILLE TECH / JURIDIQUE)
     ------------------------------------------------------------------------ */
  const tabButtons = document.querySelectorAll(".tab-btn[data-tab-group]");

  tabButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const group = btn.getAttribute("data-tab-group");
      const targetKey = btn.getAttribute("data-tab");

      const groupButtons = document.querySelectorAll(
        '.tab-btn[data-tab-group="' + group + '"]'
      );
      const groupPanels = document.querySelectorAll(
        '.tab-panel[data-panel-group="' + group + '"]'
      );

      groupButtons.forEach(function (otherBtn) {
        const isSelected = otherBtn === btn;
        otherBtn.classList.toggle("active", isSelected);
        otherBtn.setAttribute("aria-selected", String(isSelected));
      });

      groupPanels.forEach(function (panel) {
        const shouldShow = panel.id === "panel-" + targetKey;
        panel.hidden = !shouldShow;
        if (shouldShow) {
          panel.querySelectorAll(".reveal").forEach(function (el) {
            el.classList.add("is-visible");
          });
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     3B. MODALE ATELIERS PRO (A1–A4)
     ------------------------------------------------------------------------ */
  const ateliersData = {
    a1: {
      code: "Atelier A1 • Systèmes & Annuaire",
      title: "Projet Active Directory",
      context:
        "Déploiement d'un contrôleur de domaine Windows Server (AD DS) pour centraliser la gestion des utilisateurs, postes clients et stratégies de sécurité d'une PME.",
      tasks: [
        "Installation de Windows Server et promotion du rôle Active Directory (AD DS).",
        "Structuration de l'annuaire en Unités d'Organisation (UO) par service.",
        "Création des comptes utilisateurs, groupes de sécurité et déploiement de GPO.",
        "Configuration et validation des services DNS et DHCP associés au domaine."
      ],
      tech: ["Windows Server", "AD DS", "UO & Groupes", "GPO", "DNS / DHCP"],
      docHref: "./docs/doc-serveur-fichiers.pdf"
    },
    a2: {
      code: "Atelier A2 • Gestion de parc & Support",
      title: "Projet GLPI",
      context:
        "Mise en place d'une plateforme de gestion de parc informatique et de ticketing (GLPI) pour recenser les équipements et organiser le support N1/N2.",
      tasks: [
        "Déploiement de GLPI et configuration de l'inventaire matériel et logiciel du parc.",
        "Paramétrage des catégories d'incidents, groupes de techniciens et suivi du cycle de vie des tickets N1/N2.",
        "Suivi des délais de résolution et rédaction de procédures dans la base de connaissances interne."
      ],
      tech: ["GLPI", "Inventaire du parc", "Ticketing N1/N2", "Base de connaissances", "Support IT"],
      docHref: ""
    },
    a3: {
      code: "Atelier A3 • Cybersécurité PME",
      title: "Projet Cyber",
      context:
        "Analyse des risques cyber pesant sur une PME et mise en place d'un socle pragmatique de sécurisation des accès et des sauvegardes.",
      tasks: [
        "Identification des menaces et scénarios de risque sur le SI d'une PME.",
        "Application du principe du moindre privilège sur Active Directory et les partages NTFS.",
        "Durcissement des accès Windows/réseau, filtrage pare-feu et politique de sauvegarde 3-2-1."
      ],
      tech: ["Analyse des risques PME", "Moindre privilège", "Durcissement", "Pare-feu", "Sauvegarde 3-2-1"],
      docHref: "./docs/doc-serveur-fichiers.pdf"
    },
    a4: {
      code: "Atelier A4 • Réseaux d'entreprise",
      title: "Projet Cisco",
      context:
        "Conception et configuration d'une infrastructure réseau segmentée sur équipements Cisco (Switch 2960 & Routeur ISR) afin d'isoler les flux et fournir l'accès Internet.",
      tasks: [
        "Plan d'adressage IPv4 et segmentation en VLAN 10 (Admin) et VLAN 20 (Utilisateurs).",
        "Configuration des ports d'accès et du lien Trunk 802.1Q entre switch et routeur.",
        "Mise en place du routage Inter-VLAN (router-on-a-stick), du service DHCP et de la translation NAT/PAT.",
        "Tests de connectivité et vérification CLI (show vlan brief, show interfaces trunk, show ip route, ping)."
      ],
      tech: ["Cisco IOS (CLI)", "VLAN", "Trunk 802.1Q", "Routage Inter-VLAN", "DHCP", "NAT / PAT"],
      docHref: "./docs/doc-vlan-routage.pdf"
    }
  };

  const atelierModal = document.getElementById("atelier-modal");
  const atelierModalCode = document.getElementById("atelier-modal-code");
  const atelierModalTitle = document.getElementById("atelier-modal-title");
  const atelierModalContext = document.getElementById("atelier-modal-context");
  const atelierModalTasks = document.getElementById("atelier-modal-tasks");
  const atelierModalTech = document.getElementById("atelier-modal-tech");
  const atelierModalDocActions = document.getElementById("atelier-modal-doc-actions");
  const atelierModalOpen = document.getElementById("atelier-modal-open");
  const closeAtelierTop = document.getElementById("close-atelier-modal");
  const closeAtelierBottom = document.getElementById("close-atelier-modal-btn");
  const atelierCards = document.querySelectorAll(".atelier-card[data-atelier]");

  let lastAtelierTrigger = null;

  function openAtelierModal(key, triggerEl) {
    const data = ateliersData[key];
    if (!data || !atelierModal) return;

    lastAtelierTrigger = triggerEl;
    if (atelierModalCode) atelierModalCode.textContent = data.code;
    if (atelierModalTitle) atelierModalTitle.textContent = data.title;
    if (atelierModalContext) atelierModalContext.textContent = data.context;

    if (atelierModalTasks) {
      atelierModalTasks.innerHTML = "";
      data.tasks.forEach(function (item) {
        const li = document.createElement("li");
        li.textContent = item;
        atelierModalTasks.appendChild(li);
      });
    }

    if (atelierModalTech) {
      atelierModalTech.innerHTML = "";
      data.tech.forEach(function (label) {
        const span = document.createElement("span");
        span.className = "tech-badge";
        span.textContent = label;
        atelierModalTech.appendChild(span);
      });
    }

    if (atelierModalDocActions && atelierModalOpen) {
      if (data.docHref) {
        atelierModalOpen.href = data.docHref;
        atelierModalDocActions.hidden = false;
      } else {
        atelierModalDocActions.hidden = true;
      }
    }

    atelierModal.hidden = false;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(function () {
      atelierModal.classList.add("is-open");
    });
    if (closeAtelierTop) closeAtelierTop.focus();
  }

  function closeAtelierModal() {
    if (!atelierModal || atelierModal.hidden) return;
    atelierModal.classList.remove("is-open");
    document.body.style.overflow = "";
    window.setTimeout(function () {
      atelierModal.hidden = true;
    }, 200);
    if (lastAtelierTrigger) {
      lastAtelierTrigger.focus();
      lastAtelierTrigger = null;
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
     4. MODALE DE SYNTHÈSE — VEILLE TECHNOLOGIQUE
     ------------------------------------------------------------------------ */
  const veilleArticles = {
    "ad-pme": {
      meta: "CERT-FR / ANSSI • Octobre 2026",
      title: "Durcissement Active Directory en PME : réduire la surface d'attaque Windows Server",
      sourceUrl: "https://www.cert.ssi.gouv.fr/",
      summary:
        "En 2026, Active Directory reste la cible prioritaire lors des compromissions de réseaux d'entreprise en raison de droits trop permissifs et de comptes de service peu surveillés. Les recommandations du CERT-FR insistent sur la séparation stricte des comptes d'administration (modèle en tiers), l'activation de l'authentification multifacteur (MFA) sur les accès distants et l'application rapide des correctifs Windows Server. La mise en œuvre du principe du moindre privilège sur les partages SMB/NTFS et la journalisation des événements critiques permettent de détecter plus tôt toute élévation de privilèges. Pour une PME, ces mesures simples réduisent fortement le risque de compromission totale du domaine."
    },
    "backup-321": {
      meta: "Sécurité & Sauvegarde • Septembre 2026",
      title: "De la règle 3-2-1 au modèle 3-2-1-1-0 face aux ransomwares modernes",
      sourceUrl: "https://www.it-connect.fr/",
      summary:
        "Face aux ransomwares qui ciblent désormais en priorité les consoles et dépôts de sauvegarde accessibles sur le réseau, la règle classique 3-2-1 (3 copies, 2 supports différents, 1 copie hors site) ne suffit plus à elle seule. Le standard 3-2-1-1-0 ajoute deux garanties essentielles : au moins 1 copie hors ligne ou immuable (impossible à chiffrer ou supprimer même avec un compte administrateur compromis) et 0 erreur vérifiée grâce à des tests de restauration planifiés. En environnement PME, coupler un serveur de fichiers Windows Server avec un NAS dédié et une sauvegarde externalisée immuable assure une reprise d'activité rapide sans céder à l'extorsion."
    },
    "cisco-vlan": {
      meta: "Réseaux & Cisco • ANSSI • Juillet 2026",
      title: "Failles critiques sur équipements réseau et importance de la segmentation VLAN",
      sourceUrl: "https://cyber.gouv.fr/",
      summary:
        "Les bulletins de sécurité publiés en 2026 rappellent que les interfaces web d'administration et services exposés sur les switchs, routeurs et pare-feu constituent des points d'entrée très recherchés par les attaquants. Au-delà de la mise à jour régulière des firmwares Cisco IOS et de la désactivation des protocoles non chiffrés (Telnet, HTTP), l'architecture réseau joue un rôle déterminant. La création d'un VLAN d'administration dédié, distinct des VLAN utilisateurs et serveurs, combinée à des règles de filtrage (ACL / pare-feu) sur le routage Inter-VLAN, limite efficacement la propagation latérale en cas de poste compromis."
    },
    "cnil-72h": {
      meta: "Veille Juridique • CNIL • Article 33 RGPD",
      title: "Notification de violation de données sous 72h à la CNIL",
      sourceUrl: "https://www.cnil.fr/",
      summary:
        "Selon l'article 33 du RGPD, toute entreprise victime d'une violation de données à caractère personnel (cyberattaque, ransomware, fuite ou perte de matériel) doit notifier la CNIL dans un délai maximal de 72 heures après en avoir pris connaissance, dès qu'il existe un risque pour les droits et libertés des personnes. La notification détaille la nature de la violation, les catégories de données impactées et les mesures correctives engagées. En cas de risque élevé, les personnes concernées doivent également être informées directement."
    },
    "rgpd-art32": {
      meta: "Veille Juridique • CNIL / Légifrance • Article 32 RGPD",
      title: "Article 32 du RGPD : obligations de sécurité des données personnelles",
      sourceUrl: "https://www.cnil.fr/",
      summary:
        "L'article 32 du RGPD impose aux responsables de traitement et sous-traitants de mettre en œuvre des mesures techniques et organisationnelles adaptées aux risques afin de garantir la confidentialité, l'intégrité, la disponibilité et la résilience des systèmes d'information. Pour un administrateur SISR, cela implique notamment le chiffrement des données sensibles, la gestion stricte des droits d'accès (Active Directory, NTFS/SMB) selon le principe du moindre privilège et des sauvegardes régulièrement testées pour rétablir rapidement l'accès aux données."
    },
    "cnil-sanctions": {
      meta: "Veille Juridique • CNIL • Sanctions PME",
      title: "Sanctions CNIL contre les PME : défaut de sécurité et mots de passe faibles",
      sourceUrl: "https://www.cnil.fr/",
      summary:
        "Les décisions rendues par la CNIL montrent que les PME font l'objet de mises en demeure et de sanctions financières lorsqu'une violation de données révèle des négligences élémentaires de sécurité. Les manquements les plus courants concernent des mots de passe trop faibles ou partagés, l'absence de correctifs sur des serveurs exposés, l'absence de chiffrement ou des droits trop permissifs sur les partages. L'application de GPO rigoureuses, la journalisation et une sauvegarde 3-2-1 protègent l'entreprise tant sur le plan technique que réglementaire."
    }
  };

  const veilleModal = document.getElementById("veille-modal");
  const veilleModalMeta = document.getElementById("veille-modal-meta");
  const veilleModalTitle = document.getElementById("veille-modal-title");
  const veilleModalContent = document.getElementById("veille-modal-content");
  const veilleModalSource = document.getElementById("veille-modal-source");
  const closeVeilleTop = document.getElementById("close-veille-modal");
  const closeVeilleBottom = document.getElementById("close-veille-modal-btn");
  const articleButtons = document.querySelectorAll(".article-btn");

  let lastTriggerButton = null;

  function openVeilleModal(articleKey, triggerBtn) {
    const data = veilleArticles[articleKey];
    if (!data || !veilleModal) return;

    lastTriggerButton = triggerBtn;
    if (veilleModalMeta) veilleModalMeta.textContent = data.meta;
    if (veilleModalTitle) veilleModalTitle.textContent = data.title;
    if (veilleModalContent) veilleModalContent.textContent = data.summary;
    if (veilleModalSource && data.sourceUrl) {
      veilleModalSource.href = data.sourceUrl;
    }

    veilleModal.hidden = false;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(function () {
      veilleModal.classList.add("is-open");
    });
    if (closeVeilleTop) closeVeilleTop.focus();
  }

  function closeVeilleModal() {
    if (!veilleModal || veilleModal.hidden) return;
    veilleModal.classList.remove("is-open");
    document.body.style.overflow = "";
    window.setTimeout(function () {
      veilleModal.hidden = true;
    }, 200);
    if (lastTriggerButton) {
      lastTriggerButton.focus();
      lastTriggerButton = null;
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
      if (event.target === veilleModal) {
        closeVeilleModal();
      }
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
     5. FORMULAIRE DE CONTACT (VALIDATION CÔTÉ NAVIGATEUR)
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

  /* ------------------------------------------------------------------------
     6. APPARITION FLUIDE AU SCROLL (SCROLL REVEAL + STAGGER)
     ------------------------------------------------------------------------ */
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const revealTargets = document.querySelectorAll(
      "main .section-header, main .card, main .roadmap-header"
    );

    revealTargets.forEach(function (el) {
      el.classList.add("reveal");
      // Léger décalage progressif (stagger) entre les cartes d'une même grille
      const parent = el.parentElement;
      if (parent && el.classList.contains("card")) {
        const siblings = Array.from(parent.children).filter(function (child) {
          return child.classList.contains("card");
        });
        const idx = siblings.indexOf(el);
        if (idx > 0) {
          el.style.setProperty("--reveal-delay", Math.min(idx * 70, 280) + "ms");
        }
      }
    });

    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
    );

    revealTargets.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     7. CANVAS RÉSEAU ANIMÉ SUBTIL DANS LE HERO (#accueil) — 60 FPS
     ------------------------------------------------------------------------ */
  const heroCanvas = document.getElementById("hero-network-canvas");
  const heroSection = document.getElementById("accueil");

  if (heroCanvas && heroSection && !prefersReducedMotion) {
    const ctx = heroCanvas.getContext("2d");
    if (ctx) {
      let width = 0;
      let height = 0;
      let nodes = [];
      let rafId = null;
      let heroVisible = true;
      const mouse = { x: -9999, y: -9999, active: false };

      function initCanvas() {
        const rect = heroSection.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = rect.width;
        height = rect.height;
        heroCanvas.width = Math.floor(width * dpr);
        heroCanvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = width < 720 ? 22 : 42;
        nodes = [];
        for (let i = 0; i < count; i++) {
          nodes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.34,
            vy: (Math.random() - 0.5) * 0.34,
            r: 1.5 + Math.random() * 1.4
          });
        }
      }

      function drawFrame() {
        if (!heroVisible) {
          rafId = null;
          return;
        }

        ctx.clearRect(0, 0, width, height);
        const maxDist = width < 720 ? 115 : 148;

        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          // Légère attraction/réaction au survol souris
          if (mouse.active) {
            const dxm = mouse.x - n.x;
            const dym = mouse.y - n.y;
            const dm = Math.hypot(dxm, dym);
            if (dm < 170 && dm > 1) {
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(mouse.x, mouse.y);
              ctx.strokeStyle =
                "rgba(34, 211, 238, " + ((1 - dm / 170) * 0.24).toFixed(3) + ")";
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }

          // Liaisons réseau entre nœuds proches
          for (let j = i + 1; j < nodes.length; j++) {
            const o = nodes[j];
            const dx = n.x - o.x;
            const dy = n.y - o.y;
            const dist = Math.hypot(dx, dy);
            if (dist < maxDist) {
              const alpha = (1 - dist / maxDist) * 0.16;
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(o.x, o.y);
              ctx.strokeStyle = "rgba(6, 182, 212, " + alpha.toFixed(3) + ")";
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }

          // Nœud cyan discret
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(34, 211, 238, 0.42)";
          ctx.fill();
        }

        rafId = window.requestAnimationFrame(drawFrame);
      }

      heroSection.addEventListener("mousemove", function (e) {
        const rect = heroSection.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
        mouse.active = true;
      });

      heroSection.addEventListener("mouseleave", function () {
        mouse.active = false;
      });

      window.addEventListener("resize", initCanvas);

      if ("IntersectionObserver" in window) {
        const heroObserver = new IntersectionObserver(
          function (entries) {
            heroVisible = entries[0].isIntersecting;
            if (heroVisible && !rafId) {
              rafId = window.requestAnimationFrame(drawFrame);
            }
          },
          { threshold: 0.05 }
        );
        heroObserver.observe(heroSection);
      }

      initCanvas();
      rafId = window.requestAnimationFrame(drawFrame);
    }
  }
});
