# Portfolio BTS SIO Option SISR — Mathieu KAYSAVUK (Session 2027)

Site web de portfolio monopage (single-page), sobre, rapide et 100 % responsive conçu pour **Mathieu Kaysavuk**, étudiant en 2e année de **BTS SIO option SISR** à **INGETIS Paris** (Session 2027).

> **Site en ligne (HTTPS) :** [https://mhksho.github.io/portfolio-bts-sio-sisr/](https://mhksho.github.io/portfolio-bts-sio-sisr/)  
> **GitHub :** [https://github.com/mhkSHO](https://github.com/mhkSHO)  
> **Email :** [kaysavukmathieu6@outlook.com](mailto:kaysavukmathieu6@outlook.com)  
> **Téléphone :** [07 49 51 09 21](tel:+33749510921)

---

## Sections du portfolio

1. **Accueil (`#accueil`)** : présentation rapide, badges de spécialités (*Infrastructure & Réseaux*, *Administration Systèmes*, *Support IT N1/N2*) et accès directs.
2. **Présentation (`#presentation`)** : 4 cartes d'identité, bloc *À propos de moi*, frise du parcours académique (BTS SIO SISR, 1re année BTS CIM, Bac STI2D ITEC) et certifications vérifiées :
   - **CNIL — L'Atelier RGPD** (6/6 modules validés, scores 84 % à 100 %, attestations officielles consultables dans `docs/certifications/`).
   - **ANSSI — MOOC SecNumacadémie** (Modules 1 & 2 validés à 92 %, justificatif consultable).
   - **Cisco Networking Academy** (*Introduction à la cybersécurité* & *Adressage du réseau et dépannage de base*).
3. **Mon Stage en Entreprise (`#stage`)** : stage chez **SAS SUVAI** (Tremblay-en-France), environnement technique, 3 missions principales et accès direct au **site vitrine HTTPS du restaurant SUVAI** ([https://mhksho.github.io/suvai-restaurant/](https://mhksho.github.io/suvai-restaurant/)).
4. **Épreuves BTS SIO — Session 2027 (`#epreuves`)** :
   - **Épreuve E5** : Tableau de synthèse avec boutons *Ouvrir le PDF* et *Télécharger*.
   - **Épreuve E6** : onglets interactifs **Réseau** et **Système** avec résumés techniques et fiches PDF téléchargeables.
5. **Compétences & CV (`#competences`)** : 4 domaines (Réseaux, Systèmes, Virtualisation & Support, Développement & Outils), carte dédiée au CV PDF et expériences complémentaires (*Carrefour Villepinte*, application mobile *Scan Macro*).
6. **Documentation Technique (`#documentation`)** : procédures et documentations techniques au format PDF en accès direct (sans balise `<iframe>`).
7. **Veille Technologique (`#veille`)** : sujet *« La sécurisation des infrastructures PME et la stratégie de sauvegarde 3-2-1 »*, méthodologie (Feedly, CERT-FR, Google Alerts) et 3 articles récents (2026) avec modale de synthèse.
8. **Bilan & Contact (`#contact`)** : bilan des stages en 3 points clés, coordonnées directes et formulaire de contact validé côté navigateur.

---

## Choix techniques

- **HTML5, CSS3 & JavaScript pur (Vanilla JS)** : rapide, sans framework ni build obligatoire, facile à maintenir.
- **Thème sombre professionnel** : bleu nuit (`#0F172A`), cartes ardoise (`#1E293B`), bordures (`#334155`), accents cyan (`#06B6D4`) et texte clair (`#F8FAFC`).
- **Navigation fluide** : barre fixe avec mise à jour automatique de l'onglet actif au scroll (*ScrollSpy*), `scroll-mt-20` sur chaque section et menu burger mobile.
- **Zéro `<iframe>`** pour les PDF : cartes propres avec boutons d'ouverture dans un nouvel onglet et de téléchargement direct.
- **100 % compatible HTTPS** : prêt pour GitHub Pages (`Enforce HTTPS`).

---

## Structure du projet

```text
portfolio-bts-sio-sisr/
├── index.html                  # Structure monopage complète (8 sections + modale veille)
├── style.css                   # Thème sombre professionnel et responsive
├── script.js                   # ScrollSpy, menu burger, onglets E6, modale veille, formulaire
├── README.md                   # Documentation du projet
└── docs/                       # Dossier des documents PDF & attestations
    ├── certifications/         # Justificatifs officiels (CNIL L'Atelier RGPD & ANSSI SecNumacadémie)
    ├── e5-synthese.pdf
    ├── e6-reseau.pdf
    ├── e6-systeme.pdf
    ├── cv.pdf
    ├── doc-serveur-fichiers.pdf
    └── doc-vlan-routage.pdf
```

---

## Remplacer les documents PDF

Des fichiers PDF modèles valides sont inclus dans le dossier `docs/` afin qu'aucun bouton ne renvoie d'erreur 404. Pour publier vos documents définitifs, remplacez-les simplement en conservant les mêmes noms de fichiers puis faites un `git push` sur `main`.

---

© 2027 **Mathieu Kaysavuk** — Portfolio BTS SIO SISR.
