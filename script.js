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
      if (window.innerWidth > 1060) {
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

    // Décalage correspondant à la barre fixe + marge confortable
    const scrollMarker = window.scrollY + 130;
    let currentId = sections[0].id;

    sections.forEach(function (section) {
      if (section.offsetTop <= scrollMarker) {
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

  // Initialisation au chargement
  updateActiveSectionOnScroll();

  /* ------------------------------------------------------------------------
     3. ONGLETS INTERACTIFS ÉPREUVE E6 (RÉSEAU / SYSTÈME)
     ------------------------------------------------------------------------ */
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const targetKey = btn.getAttribute("data-tab");

      tabButtons.forEach(function (otherBtn) {
        const isSelected = otherBtn === btn;
        otherBtn.classList.toggle("active", isSelected);
        otherBtn.setAttribute("aria-selected", String(isSelected));
      });

      tabPanels.forEach(function (panel) {
        const shouldShow = panel.id === "panel-" + targetKey;
        panel.hidden = !shouldShow;
      });
    });
  });

  /* ------------------------------------------------------------------------
     4. MODALE DE SYNTHÈSE — VEILLE TECHNOLOGIQUE
     ------------------------------------------------------------------------ */
  const veilleArticles = {
    "ad-pme": {
      meta: "CERT-FR / ANSSI • Octobre 2026",
      title: "Durcissement Active Directory en PME : réduire la surface d'attaque Windows Server",
      summary:
        "En 2026, Active Directory reste la cible prioritaire lors des compromissions de réseaux d'entreprise en raison de droits trop permissifs et de comptes de service peu surveillés. Les recommandations du CERT-FR insistent sur la séparation stricte des comptes d'administration (modèle en tiers), l'activation de l'authentification multifacteur (MFA) sur les accès distants et l'application rapide des correctifs Windows Server. La mise en œuvre du principe du moindre privilège sur les partages SMB/NTFS et la journalisation des événements critiques permettent de détecter plus tôt toute élévation de privilèges. Pour une PME, ces mesures simples réduisent fortement le risque de compromission totale du domaine."
    },
    "backup-321": {
      meta: "Sécurité & Sauvegarde • Septembre 2026",
      title: "De la règle 3-2-1 au modèle 3-2-1-1-0 face aux ransomwares modernes",
      summary:
        "Face aux ransomwares qui ciblent désormais en priorité les consoles et dépôts de sauvegarde accessibles sur le réseau, la règle classique 3-2-1 (3 copies, 2 supports différents, 1 copie hors site) ne suffit plus à elle seule. Le standard 3-2-1-1-0 ajoute deux garanties essentielles : au moins 1 copie hors ligne ou immuable (impossible à chiffrer ou supprimer même avec un compte administrateur compromis) et 0 erreur vérifiée grâce à des tests de restauration planifiés. En environnement PME, coupler un serveur de fichiers Windows Server avec un NAS dédié et une sauvegarde externalisée immuable assure une reprise d'activité rapide sans céder à l'extorsion."
    },
    "cisco-vlan": {
      meta: "Réseaux & Cisco • Juillet 2026",
      title: "Failles critiques sur équipements réseau et importance de la segmentation VLAN",
      summary:
        "Les bulletins de sécurité publiés en 2026 rappellent que les interfaces web d'administration et services exposés sur les switchs, routeurs et pare-feu constituent des points d'entrée très recherchés par les attaquants. Au-delà de la mise à jour régulière des firmwares Cisco IOS et de la désactivation des protocoles non chiffrés (Telnet, HTTP), l'architecture réseau joue un rôle déterminant. La création d'un VLAN d'administration dédié, distinct des VLAN utilisateurs et serveurs, combinée à des règles de filtrage (ACL / pare-feu) sur le routage Inter-VLAN, limite efficacement la propagation latérale en cas de poste compromis."
    }
  };

  const veilleModal = document.getElementById("veille-modal");
  const veilleModalMeta = document.getElementById("veille-modal-meta");
  const veilleModalTitle = document.getElementById("veille-modal-title");
  const veilleModalContent = document.getElementById("veille-modal-content");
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

    veilleModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeVeilleTop) closeVeilleTop.focus();
  }

  function closeVeilleModal() {
    if (!veilleModal || veilleModal.hidden) return;
    veilleModal.hidden = true;
    document.body.style.overflow = "";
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
});
