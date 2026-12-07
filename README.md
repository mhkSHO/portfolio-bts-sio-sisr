# Portfolio BTS SIO Option SISR — Mathieu KAYSAVUK (Session 2027)

Site web de portfolio monopage (single-page), sobre, rapide et 100 % responsive conçu selon le **synoptique officiel BTS SIO option SISR (Session 2027)** pour **Mathieu Kaysavuk**, étudiant à **INGETIS Paris**.

> **Site en ligne (HTTPS) :** [https://mhksho.github.io/portfolio-bts-sio-sisr/](https://mhksho.github.io/portfolio-bts-sio-sisr/)  
> **Site vitrine SAS SUVAI (HTTPS) :** [https://mhksho.github.io/suvai-restaurant/](https://mhksho.github.io/suvai-restaurant/)  
> **GitHub :** [https://github.com/mhkSHO](https://github.com/mhkSHO)  
> **Email :** [kaysavukmathieu6@outlook.com](mailto:kaysavukmathieu6@outlook.com)  
> **Téléphone :** [07 49 51 09 21](tel:+33749510921)

---

## Structure du portfolio (Synoptique officiel — 7 sections)

1. **Accueil & Présentation (`#accueil`) — Bloc oral 10 min** :
   - Hero + 6 sous-blocs structurés : *Présentation du candidat*, *Présentation du BTS SIO (SISR / SLAM)*, *L'École (INGETIS Paris)*, *L'Entreprise (SAS SUVAI + lien HTTPS vers le site vitrine)*, *Mon rôle dans l'entreprise (3 missions + stack technique)* et *CV à jour (PDF)*.
2. **Certifications — Option EF3 (`#certifications`)** :
   - Cartes badges d'organismes certifiants : **Cisco Networking Academy** (2 certifications validées), **CNIL — L'Atelier RGPD** (6/6 modules validés avec attestations officielles), **ANSSI — MOOC SecNumacadémie** (En cours : Modules 1 & 2 validés à 92 % avec justificatif), **Cisco / NDG Linux** (Prévue).
3. **Épreuves E5 & E6 (`#epreuves`)** :
   - **Épreuve E5** : Tableau de synthèse (Session 2027) en PDF (sans `<iframe>`).
   - **Épreuve E6** : 2 onglets interactifs (*Fiche de situation 1 — Réseau* & *Fiche de situation 2 — Système*) avec ouverture/téléchargement PDF.
4. **Ateliers Pro (`#ateliers`)** :
   - 4 cartes cliquables ouvrant une modale détaillée (Contexte, Travaux réalisés, Technologies utilisées, Fiche PDF) : **A1 Projet AD**, **A2 Projet GLPI**, **A3 Projet Cyber**, **A4 Projet Cisco**.
5. **Veille Technologique & Juridique (`#veille`) — Bloc oral 3–4 min** :
   - Double volet par onglets : **Veille Technologique** (*Cybersécurité des infrastructures PME & sauvegarde 3-2-1* — CERT-FR, IT-Connect, ANSSI) & **Veille Juridique** (*RGPD & CNIL* — 72h, Article 32, Sanctions 2026) + bloc *Outils & Méthodologie* (Feedly, CERT-FR, Portail CNIL, Google Alerts).
6. **Compétences & Documentation (`#competences`)** :
   - 4 blocs de compétences (*Réseaux*, *Systèmes*, *Virtualisation & Support*, *Développement & Outils*) + 2 cartes de Documentation technique PDF téléchargeables.
7. **Bilan & Contact (`#contact`)** :
   - Bilan des stages en 3 points clés, coordonnées directes, formulaire de contact validé côté navigateur et footer `© 2027 Mathieu Kaysavuk — Portfolio BTS SIO SISR`.

---

## Architecture technique

- **HTML5, CSS3 & JavaScript pur (Vanilla JS)** — aucune dépendance externe hors Google Fonts HTTPS (`Plus Jakarta Sans`).
- **Thème sombre professionnel** : `#0F172A`, cartes `#1E293B`, bordures `#334155`, accents cyan `#06B6D4`, texte `#F8FAFC`.
- **Navigation sans décalage** : classe `scroll-mt-20` sur chaque section et *ScrollSpy* basé sur `getBoundingClientRect().top <= 120`.
- **Zéro `<iframe>`** pour les PDF : ouverture directe nouvel onglet + téléchargement.
- **Déploiement HTTPS** : hébergé sur GitHub Pages avec `Enforce HTTPS`.

---

## Fichiers du dépôt

```text
portfolio-bts-sio-sisr/
├── index.html
├── style.css
├── script.js
├── README.md
└── docs/
    ├── cv.pdf                       # CV officiel PDF de Mathieu Kaysavuk
    ├── e5-synthese.pdf              # Tableau de synthèse E5 (Session 2027)
    ├── e6-reseau.pdf                # Fiche de situation 1 E6 — Réseau
    ├── e6-systeme.pdf               # Fiche de situation 2 E6 — Système
    ├── atelier-a1-ad.pdf            # Fiche Atelier A1 — Active Directory
    ├── atelier-a2-glpi.pdf          # Fiche Atelier A2 — GLPI
    ├── atelier-a3-cyber.pdf         # Fiche Atelier A3 — Cybersécurité PME
    ├── doc-serveur-fichiers.pdf     # Documentation Serveur de fichiers & Sauvegardes
    ├── doc-vlan-routage.pdf         # Procédure VLAN, Trunk 802.1Q & Inter-VLAN
    └── certifications/              # Attestations officielles CNIL (6/6) & justificatif ANSSI
```

---

© 2027 **Mathieu Kaysavuk** — Portfolio BTS SIO SISR.
