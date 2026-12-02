# AUDIT — Portfolio Eric Evina Mbaho

**Date de l'audit :** 2 décembre 2026
**Périmètre :** code local (`C:\Users\Poupou\Desktop\portfolio`), site déployé (https://portfolio-evijo30-max.vercel.app/), compte GitHub `Evijo30-max`.
**Mode :** lecture seule stricte. Aucune écriture sur GitHub, aucun repo créé, aucune visibilité modifiée, aucun push.

---

## 0. Résumé exécutif

Le portfolio et GitHub racontent aujourd'hui **deux histoires différentes**.

- Le portfolio affiche **7 projets + 3 collaborations = 10 cartes**. Un seul de ces 10 correspond à un repo réel de ton compte : **DailyMobile**. Les 9 autres n'ont aucun repo.
- Ton compte contient **9 repos** (8 publics + `laundryservice` privé). **6 d'entre eux ne sont pas dans le portfolio** : `terraform-aws`, `CamTrustBank`, `balindi-awards`, `mcwallet`, `voyage`, `laundryservice`. (`Equipe5` est un TP de cours, exclu par décision.)
- **7 cartes sur 10 utilisent une image réutilisée** d'un autre projet, et les 6 images du portfolio sont des visuels générés par IA (dashboards fictifs, faux écran de Raspberry Pi avec texte illisible), pas des captures.
- **Tous les liens « projet » pointent vers `#contact`.** Aucun ne mène à un repo.
- Les compteurs sont faux : « 8 projets » (il y en a 10 cartes / 7 projets / 4 repos réels hors cours), « 2 certifications » (0 obtenue), « 1 240 contributions » (chiffre codé en dur), grille de contributions générée par une fonction sinus.
- Deux incohérences factuelles sur DailyMobile : stack « NODE » annoncée alors que le repo est **Django + templates + DRF** ; description copiée de HomeLab avec une faute (« Répération »).
- **Point de sécurité à traiter :** le repo `dailymobile` contient un fichier versionné nommé `connexion paul kamga` (dont le nom suggère des identifiants) ainsi qu'un dossier `.venv/` complet ; `mcwallet` contient aussi `.venv/` (26 Mo). Je n'ai pas ouvert le fichier suspect — voir question 18.

**Conclusion :** la Phase 2 est faisable et bien cadrée. Mais 12 informations personnelles doivent être confirmées avant toute écriture (section F), et 3 points bloquent une partie du travail (URLs de démo, sort de `laundryservice`, contenu du fichier suspect).

---

## A. Audit du portfolio (code + site en ligne)

Le site en ligne correspond **exactement** au code local (mêmes textes, mêmes liens, mêmes images). Le repo `mon-portfolio` a 3 commits sur `main` (`premier rendu`, `mes projets`, `portfolio v0`) ; branche `main` propre, à jour avec `origin/main`.

### A.1 Structure du site

| Ordre | Section | Composant | Index affiché |
|---|---|---|---|
| — | Hero | `components/hero.tsx` | `Portfolio — 2026` |
| — | Marquee | `components/marquee.tsx` | — |
| 1 | À propos | `components/about.tsx` | `01` |
| 2 | Compétences | `components/skills-matrix.tsx` | `02` |
| — | Terminal « stack » | `components/tech-stack.tsx` | — (non numéroté) |
| 3 | Projets | `components/projects.tsx` | `03` |
| 4 | Collaborations | `components/collab.tsx` | `04` |
| — | Activité git | `components/github-stats.tsx` | `//` (non numéroté) |
| 5 | Parcours | `components/timeline.tsx` | `05` |
| 6 | Le Lab | `components/lab.tsx` | `06` |
| 7 | Services | `components/services.tsx` | `07` |
| — | Témoignages | `components/testimonials.tsx` | `//` (non numéroté) |
| 8 | Notes & articles **+ Formation** | `components/writing-certs.tsx` | `08` (Formation sans numéro) |
| 9 | Certifications | `components/writing-certs.tsx` | `09` |
| — | Contact | `components/contact.tsx` | — |
| — | Footer | `components/footer.tsx` | — |

Le menu (`lib/data.ts:1-10`) liste 7 entrées et n'affiche que `01`→`06` puis `067` (faute de frappe pour `07`). « Services » n'est pas dans le menu.

### A.2 Cartes projet

| # | Nom | Statut affiché | Stack affichée | Lien | Image | Réalité |
|---|---|---|---|---|---|---|
| 1 | NetPulse | `ongoing` | Python, SNMP, React, WebSocket | `#contact` | `project-network-monitor.png` (IA) | Aucun repo |
| 2 | TunnelForge | `ongoing` | WireGuard, Go, Linux, CLI | `#contact` | `project-vpn.png` (IA) | Aucun repo |
| 3 | MeshSense | `ongoing` | Raspberry Pi, MQTT, Python, Grafana | `#contact` | `project-iot.png` (IA) | Aucun repo |
| 4 | GridBoard | `ongoing` | Next.js, TypeScript, D3, Postgres | `#contact` | `project-dashboard.png` (IA) | Aucun repo |
| 5 | netcli | `ongoing` | Python, Netmiko, Click, YAML | `#contact` | `project-cli.png` (IA) | Aucun repo |
| 6 | HomeLab | `ongoing` | Proxmox, BGP, Docker, Ansible | `#contact` | `project-lab.png` (IA) | Aucun repo |
| 7 | DailyMobile | `ongoing` | DJANGO, **NODE**, Docker, PostgreSQL | `#contact` | `project-lab.png` ⚠️ **= image de HomeLab** | Repo réel `dailymobile` : Django + templates + DRF + PostgreSQL, **pas de Node** |

**Statut réel de chaque carte :** les 6 premiers sont des **projets non commencés** (à requalifier « Planifié » après création du repo) ; DailyMobile est un **projet réel en développement** (authentification, catalogue, commandes, réparations ; dernier commit 2026-09-04).

### A.3 Collaborations

| Nom | Année | Catégorie | Description | Image | Réalité |
|---|---|---|---|---|---|
| Carburflow | 2026 | Supervision et audit de carburant | « Outil de supervision temps réel qui cartographie **les actions liées** et visualise le flux de carburant de Camtel site par site » | `project-network-monitor.png` ⚠️ = NetPulse | Aucun repo ; copie de la phrase de NetPulse |
| GBLrecover | `ongoing` | Audit finance | « gestionnaire de portefeuille, créances avec interface de contrôle et d'audit » (minuscule initiale, pas de verbe) | `project-vpn.png` ⚠️ = TunnelForge | Aucun repo |
| ClubInfo | 2026 | WEB | « Site vitrine du club Informatique de Supptic » | `project-iot.png` ⚠️ = MeshSense | Aucun repo |

### A.4 Liens et identité

| Élément | Valeur actuelle | Problème |
|---|---|---|
| GitHub (contact + hero) | `https://github.com/Evijo30-max/` | Valide |
| LinkedIn | `https://linkedin/` | **URL invalide** (`lib/data.ts:361`) |
| Twitter | `#` | **Faux lien** (`lib/data.ts:363`) |
| Email | `evijoevijo371@gmail.com` (+ espaces en fin de valeur dans `lib/data.ts:362`) | Valide, à nettoyer |
| Localisation hero | `France · GMT+1` (`hero.tsx:109`) | Contredit le footer « Douala » |
| Fuseau footer | `Europe/Paris` (`footer.tsx:15`) | Contredit Douala (Africa/Douala, GMT+1 aussi — l'heure est juste, le libellé non) |
| Meta `generator` | `v0.app` (`app/layout.tsx`) | À retirer en Phase 3 (cosmétique) |
| Homepage du repo `mon-portfolio` | `mon-portfolio-olive-psi.vercel.app` | **Ne correspond pas** au site en ligne `portfolio-evijo30-max.vercel.app` |

---

## B. Audit des 9 repos GitHub

Accès : API publique GitHub (lecture). **`laundryservice` est privé et inaccessible sans `GITHUB_TOKEN`** (404 sur toutes les routes). Aucun token présent localement, `gh` non installé.

| Repo | Visib. | Langage (API) | Créé | Dernier push | README | Description GitHub | Topics |
|---|---|---|---|---|---|---|---|
| `terraform-aws` | public | HCL | 2026-12-01 | 2026-12-02 | Oui (FR, 7,2 ko) | « infrastructure terraform as code » | aucun |
| `balindi-awards` | public | HTML | 2026-11-10 | 2026-11-30 | **Non** | « La plateforme d'élection miss-mister pour la rencontre de la famille Balindi » | aucun |
| `Equipe5` | public | R | 2026-11-23 | 2026-11-25 | Oui (6,8 ko) | « ITT3-IR_Equipe5 Repot dédié à la réalisation des TP de Bases de Données Avancées » | aucun |
| `CamTrustBank` | public | Python | 2026-10-26 | 2026-11-13 | Oui (4,4 ko) | « BINÔMES: Evina & Mboukem » | aucun |
| `mon-portfolio` | public | TypeScript | 2026-09-13 | 2026-09-20 | Oui | « Ce portfolio est la vitrine de tout ce dont j'ai déjà eu à réaliser… » | aucun |
| `voyage` | public | TypeScript | 2026-09-19 | 2026-09-19 | **Non** | *(aucune)* | aucun |
| `mcwallet` | public | Python | 2026-08-31 | 2026-09-15 | Oui (3,1 ko, détaillé) | *(aucune)* | aucun |
| `dailymobile` | public | Python | 2026-08-31 | 2026-09-04 | **Partiel** : `READ.md` (faute de nom, donc **invisible** sur GitHub) | *(aucune)* | aucun |
| `laundryservice` | **privé** | ? | ? | ? | ? | ? | ? |

Aucun repo n'a de licence ni de topics. 2 étoiles sur `dailymobile`, 2 sur `mcwallet`, 1 sur `mon-portfolio` (5 au total).

### B.1 Détail par repo

**`terraform-aws`** — 8 fichiers : `main.tf`, `variables.tf`, `outputs.tf`, `versions.tf`, `terraform.tfvars.example`, `.terraform.lock.hcl`, `README.md`, `.gitignore`. Le README dit explicitement « TP3 — Infrastructure as Code avec Terraform (Groupe 3) », décrit un VPC, 2 sous-réseaux publics, 2 privés, une EC2 Ubuntu/Nginx et un ALB optionnel. **C'est un TP de cours**, pas un projet personnel. Code réel (HCL), aucun déploiement prouvé.
→ *Langage réel : HCL/Terraform.* La description GitHub « infrastructure terraform as code » est faible (minuscule, pas de contexte).

**`balindi-awards`** — 45 fichiers. Deux applications cohabitent : un front statique `public/` (index, candidat, admin, CSS, JS, photos) servi par **Express/Node** (`server.js`) avec **Socket.IO**, et une version **Cloudflare Workers** (Durable Object + KV) décrite dans `DEPLOIEMENT.md` ; un échafaudage **Next.js** (`app/`, `components/`) est aussi présent. Commits : « v1 site de vote en ligne gratuit fonctionnel », « dernier refacto avant mise en ligne », « element pour la demo », « lien stable ». Contient `candidats.json`, `generate_video_demo.py`, `generate_voice.py`, `public/audio/demo-voiceover.mp3`, une vidéo `Balindi_Awards_Demo_Officielle.mp4`.
→ **Projet réel et fonctionnel** (vote en ligne). **Aucune URL de démo déclarée sur GitHub.**
→ *Langage réel : JavaScript/HTML (Node/Express + Workers), pas « HTML » seul.*

**`Equipe5`** — 46 fichiers, TP de **Bases de Données Avancées** (PostgreSQL, MongoDB, pgvector, K-means/AFC en R), rapports et scripts SQL. Tu y figures comme **M5 — EVINA MBAHO ERIC**. README de 6,8 ko avec organigramme de l'équipe de 5.
→ **Travail de cours en équipe.** Exclu du portfolio par ta décision (sauf avis contraire).
→ *Langage réel : SQL + R + Markdown.*

**`CamTrustBank`** — 55 fichiers. TP **0.1 / TP3 / TP4** « Ce qui circule en clair » : exports de configuration **Cisco** (R-SIEGE, R-DLA, R-FAI), 10 captures `pcapng` (ARP, DHCP, DNS, TCP, HTTP/HTTPS, FTP, Telnet/SSH, SNMP), rapport PDF, topologie EVE-NG, outils Python (`reportlab`) de génération de PDF et de vérification d'intégrité. **Binôme Evina & Mboukem.** Le README est très honnête et documenté (périmètre, limites, secrets expurgés).
→ **Travail académique en binôme**, pas un produit. Le langage « Python » vient uniquement des outils de génération du rapport.
→ Le README affirme encore « Aucun push… n'a été effectué » alors que le repo est public et poussé : **incohérence à corriger**.

**`mon-portfolio`** — ce repo. 3 commits, homepage déclarée erronée (voir A.4). README présent (non inspecté en détail).

**`voyage`** — 23 fichiers dans `voyage-de-bus/` : Next.js 16 + React 19 + TypeScript + Tailwind + Recharts. Pages `reservation`, `suivi-colis`, `colis`, `dashboard`, `agences/generale-voyage` ; composants `booking-flow`, `parcel-flow`, `agency-dashboard`, `voyage-landing`. **Un seul commit « initial commit frontend ».** Aucun back-end, aucune base, aucune API ; les flux sont des interfaces.
→ **Maquette / démo front-end uniquement.** Ne doit pas être présenté comme un service fonctionnel.

**`mcwallet`** — 8 302 fichiers (**dont `.venv/` complet versionné**, 26 Mo). `backend/` Django 6 + DRF + SimpleJWT, apps `users`, `wallets`, `transactions` ; `frontend/` React 19 + Vite + React Router 7 + Axios ; `docker-compose.yml` PostgreSQL 17 ; `.env.example` ; commandes `seed_investors` / `seed_demo`. README détaillé : multi-devises (XAF, USD, EUR, GBP, CAD), dépôts/retraits validés par admin, conversions atomiques, tableaux de bord admin.
→ **Projet réel et complet en local** (back + front + seed). Pas de démo en ligne. README contient des comptes de démonstration (acceptable, ce sont des comptes de seed).
→ *Langage réel : Python (Django) + TypeScript (React).*

**`dailymobile`** — 6 839 fichiers (**dont `.venv/`**), 72 fichiers hors venv. Projet **Django 6.1** + **templates Django** + **DRF** + **PostgreSQL 18**, apps `catalogue`, `core` (auth custom), `orders`, `repairs` ; `schema.sql`, `schema_v1_2.sql`, `schema_v1_3.sql` ; templates `auth`, `catalogue`, `orders`, `repairs`.
→ **Aucun Node, aucun React.** La stack réelle est : Python, Django, Django REST Framework, PostgreSQL, HTML/CSS (templates).
→ README nommé **`READ.md`** (donc non reconnu par GitHub) ; `requirements.txt` présent.
→ **Fichier versionné `connexion paul kamga`** (200 sur raw.githubusercontent) : nom inquiétant, contenu **non ouvert**.

**`laundryservice`** — privé. Impossible à auditer sans token. Contenu, stack, état, README : **inconnus**.

---

## C. Rapprochement portfolio ↔ GitHub (5 catégories)

### C.1 Dans le portfolio ET sur GitHub — cohérence à vérifier

| Projet portfolio | Repo | Cohérence | Actions |
|---|---|---|---|
| DailyMobile | `dailymobile` | ❌ Description copiée de HomeLab (« DNS auto-hébergé et CI/CD complet ») + faute « Répération » + stack « NODE » fausse + image de HomeLab + aucun lien | Réécrire description/stack d'après le code, image propre, lien repo |

**Aucun autre projet du portfolio n'a de repo.** Une seule correspondance réelle.

### C.2 Dans le portfolio mais PAS sur GitHub (9 cartes)

NetPulse, TunnelForge, MeshSense, GridBoard, netcli, HomeLab (6 projets) + Carburflow, GBLrecover, ClubInfo (3 collaborations).
→ Traitement prévu : création de 6 repos documentés (Phase 2) ; collaborations selon tes réponses (Q8–Q10).

### C.3 Sur GitHub mais PAS dans le portfolio (6 repos)

| Repo | Faut-il l'ajouter ? | Réserve |
|---|---|---|
| `terraform-aws` | Selon ta décision | C'est un **TP de cours** (Groupe 3), pas un projet personnel |
| `CamTrustBank` | Selon ta décision | **TP académique en binôme** ; peut devenir une étude de cas réseau/sécurité |
| `balindi-awards` | Oui (projet réel fonctionnel) | Manque URL de démo, README, description correcte |
| `mcwallet` | Oui (projet réel complet) | Manque description, `.venv` à retirer du repo |
| `voyage` | Oui, **comme maquette front-end** | Ne pas le vendre comme fonctionnel |
| `laundryservice` | **Bloqué** | Privé, contenu inconnu → Q7 |

### C.4 Doublons et noms ambigus

| Constat | Détail |
|---|---|
| Doublon d'image | `DailyMobile` → `project-lab.png` (= HomeLab) |
| Doublon d'image | `Carburflow` → `project-network-monitor.png` (= NetPulse) |
| Doublon d'image | `GBLrecover` → `project-vpn.png` (= TunnelForge) |
| Doublon d'image | `ClubInfo` → `project-iot.png` (= MeshSense) |
| Doublon de texte | Description de DailyMobile = HomeLab + « Boutique online… » |
| Doublon de texte | Description de Carburflow = NetPulse avec « paquets » → « carburant » |
| Nom ambigu | `terraform-aws` (nom technique) vs « TP3 Terraform » (contenu réel) |
| Nom ambigu | `Equipe5` (nom d'équipe, pas de projet) |
| Nom ambigu | `voyage` → contenu `voyage-de-bus` (deux niveaux) |
| Nom ambigu | `CamTrustBank` = entreprise **fictive** du TP (à ne pas présenter comme client réel) |
| Nom ambigu | `mon-portfolio` vs « portfolio » : le repo se présente comme la vitrine de « toute ma vie professionnelle » alors qu'il est étudiant |
| Faute | README `READ.md` sur `dailymobile` |
| Incohérence | README `CamTrustBank` dit « aucun push effectué », repo public poussé |
| Incohérence | Homepage `mon-portfolio` ≠ URL réelle du site |
| Technique | Portfolio en Next.js 16.3.3, mais `pnpm-lock.yaml` **et** `package-lock.json` coexistent ; `packageManager: pnpm@12.3.4` |

### C.5 Repos à exclure ou à confirmer

| Repo | Recommandation | Raison |
|---|---|---|
| `Equipe5` | **Exclure** du portfolio | TP de cours de Bases de Données Avancées (ta décision) |
| `mon-portfolio` | **Ne pas** lister comme projet | Méta-projet (ta décision) |
| `terraform-aws` | **À confirmer** | TP de cours → soit exclu, soit présenté comme « TP Infrastructure as Code » assumé |
| `CamTrustBank` | **À confirmer** | TP en binôme → étude de cas possible, mais ce n'est pas un projet produit |
| `laundryservice` | **À confirmer** (Q7) | Privé, inaccessible |

---

## D. Inventaire complet de la mockdata (fichier : ligne)

### D.1 Données inventées ou non vérifiées

| # | Donnée | Fichier : ligne | Problème | Traitement proposé |
|---|---|---|---|---|
| 1 | « 19 ans » | `components/about.tsx:59` | Exact **seulement si** né en 2007 (frise `lib/data.ts:238`) | Confirmer la date de naissance (Q1) ou calculer dynamiquement |
| 2 | « 8 projets » | `components/about.tsx:60` | Il y a 7 cartes projet + 3 collaborations ; 4 projets réels hors cours | Recalculer : « 4 projets » (dailymobile, mcwallet, balindi-awards, voyage) + « 6 en conception » |
| 3 | « 2 certifications » | `components/about.tsx:61` | **0 certification obtenue** (les 7 sont « En cours ») | Remplacer par « 0 » ou supprimer le compteur |
| 4 | Stats git : 7 repos / 43 commits / 2 stars / 1 PR | `lib/data.ts:275-280`, affiché par `github-stats.tsx` | 7 repos est faux (9), 43 commits non vérifié, 2 stars faux (5), 1 PR non vérifié | Remplacer par les données réelles de l'API GitHub ou retirer la section |
| 5 | « 1 240 contributions cette année » | `components/github-stats.tsx:90` | **Chaîne codée en dur**, aucun appel API | Supprimer ou brancher sur l'API |
| 6 | Grille de contributions (182 cases) | `components/github-stats.tsx:44-52, 73` | Couleurs générées par `Math.abs(Math.sin(i*12.9898)*43758.5453)` — **purement décoratif** | Supprimer la grille ou utiliser les vraies contributions |
| 7 | 6 images projet | `public/project-*.png` | **Visuels générés par IA**, faux dashboards, faux texte illisible ; jamais des captures | Remplacer par un diagramme d'architecture par projet, ou aucune image |
| 8 | 7 statuts « ongoing » | `lib/data.ts:77,87,97,107,117,127,137` | Statut flou et identique partout | Statut réel : Planifié / En conception / En développement |
| 9 | 3 articles | `lib/data.ts:343-347` | Titres, dates, durées de lecture inventés ; tous pointent `#contact` (`writing-certs.tsx:22`) | Supprimer la section |
| 10 | 4 expériences Lab | `lib/data.ts:282-287` | Aucun lien, aucun repo, aucune preuve | Supprimer ou fournir des URLs |
| 11 | 5 témoignages | `lib/data.ts:310-338` | Auteur/rôle non vérifiés, autorisation inconnue, fautes (« Perséverant », « lâches rien ») | Confirmer chaque témoignage (Q15) ou supprimer |
| 12 | 7 certifications | `lib/data.ts:349-357` | Toutes « En cours », aucune date, aucun lien de vérification | Garder uniquement ce qui est **réellement en cours**, avec organisme + date de début |
| 13 | Marquee « APPLE · CONSOLE · ECHECS · DAMES · ENTREPRENEURIAT » | `lib/data.ts:12-28` | Bruit sans rapport avec le profil technique | Réduire aux domaines réels |
| 14 | Compétences non démontrées : Juniper, pfSense, Arch, Proxmox, VMware, Ansible, BGP/OSPF, Flask, PHP, Java, Cisco IOS | `lib/data.ts:30-71` | Aucun repo ne les démontre (voir Q11-Q13) | Confirmer ou retirer |
| 15 | Services (3 offres) | `lib/data.ts:291-308` | Positionnement commercial non confirmé | Confirmer (Q14) |
| 16 | « Fin de formation secondaire — Cameroun / Système éducatif Camerounais » | `lib/data.ts:210-215` | Entrée vide de sens (pas un diplôme) | Supprimer |
| 17 | « Naissance du prodige — Enfant au destin sûrement prometteur » | `lib/data.ts:234-238` | Ton non professionnel | Q16 |
| 18 | Décès de ta mère mêlé à « Fin de formation primaire » | `lib/data.ts:228-233` | Événement personnel dans une entrée académique, avec fautes (« due », « ms mère ») | Q16 (recommandation : retirer de la frise, garder le footer « All for my mum ») |
| 19 | « France · GMT+1 » | `components/hero.tsx:109` | Contredit Douala | Q2 |
| 20 | « Disponible pour missions » | `components/hero.tsx:111` | Affirmation non confirmée | Q14 |
| 21 | LinkedIn / Twitter | `lib/data.ts:361,363` | URL invalide / `#` | Q3 |
| 22 | Index de menu `067` | `lib/data.ts:8` | Faute de frappe | Corriger en `07` |

### D.2 Fautes et erreurs de texte (à corriger partout)

| Texte | Fichier : ligne | Correction |
|---|---|---|
| « où mon expertise **à** été **sollicité** » | `components/collab.tsx:14` | « où mon expertise **a** été **sollicitée** » |
| « Répération » | `lib/data.ts:140` | « Réparation » |
| « Perséverant » | `lib/data.ts:331` | « Persévérant » |
| « de lâches rien » | `lib/data.ts:331` | « ne lâche rien » |
| « Intellectuellement assis » | `lib/data.ts:331` | Formulation à revoir (témoignage : ne pas réécrire sans autorisation) |
| « École nationale **supérieur** des postes… des **informations** et de la **communications** » | `lib/data.ts:207,244` | « École nationale **supérieure** des postes, des télécommunications et des technologies de l'**information** et de la **communication** » |
| « Boutique **online** » | `lib/data.ts:140` | « Boutique en ligne » |
| « Commande, Répération, DNS auto-hébergé » | `lib/data.ts:140` | Réécriture complète (voir B.1 dailymobile) |
| « Deux premières années de **familiarisations** et d'études **globales** » | `lib/data.ts:208` | Formulation à revoir |
| « Malheureusement j'ai aussi **due** vivre le décès de **ms** mère » | `lib/data.ts:232` | « dû », « ma » (ou suppression, Q16) |
| « **rigueur** analytique » (minuscule en début de phrase) | `lib/data.ts:259` | Majuscule |
| « **Internationnal** » | `lib/data.ts:268` | « International » |
| « Supptic » / « Sup'ptic » | `lib/data.ts:186`, `components/collab.tsx` (data) | « SUP'PTIC » |
| « Cameroon Telecommunications - CAMTEL » | `lib/data.ts:195` | « Cameroon Telecommunications (CAMTEL) » |
| « une **plateformes** » | `lib/data.ts:196` | « une plateforme » |
| « Boutique online pour particulier » | `lib/data.ts:140` | « pour particuliers » |
| « Cameroon » (footer/meta) | divers | Uniformiser « Cameroun » en français |
| « Evijo 30 . » / « Evijo30@homelab » | `footer.tsx:29`, `tech-stack.tsx:16` | Cohérence de marque à valider |

---

## E. Audit Éducation / Parcours / Formations

### E.1 État actuel : trois sources qui se chevauchent

**Source 1 — « Parcours » (`TIMELINE`, `lib/data.ts:191-240`)** mélange 5 natures d'information :
1. Stages : CAMTEL 2026, Mbaho Automobile 2025 ✅
2. Scolarité : Cycle ingénieur « 2024-2026 », « Fin de formation secondaire » 2024, « Fin de formation primaire » 2017 ❌ (doublon avec Éducation)
3. Projet associatif : admin réseau 2023 ✅ (expérience)
4. Autodidacte : « Premiers pas — Développement » 2022 ✅ (expérience)
5. Événements personnels : « Naissance du prodige » 2007, décès de ta mère 2017 ❌

**Source 2 — « Formation » (`EDUCATION`, `lib/data.ts:242-273`)**, rendue **dans le composant des articles** (`writing-certs.tsx:66-92`), sans numéro, donc visuellement rattachée à « Notes & articles » :
- Cycle ingénieur « 2024 — En cours » (`data.ts:246`)
- Baccalauréat C 2024 (`data.ts:252`)
- Probatoire C 2023 (`data.ts:258`)
- BEPC 2021 (`data.ts:264`)
- **CEP 2023** (`data.ts:270`)

**Source 3 — « Certifications » (`CERTS`, `lib/data.ts:349-357`)** : 7 entrées, toutes « En cours », aucune date.

### E.2 Doublons constatés

| Doublon | Occurrence 1 | Occurrence 2 | Problème |
|---|---|---|---|
| Cycle ingénieur SUP'PTIC | `TIMELINE` « 2024-2026 » (`data.ts:204`) | `EDUCATION` « 2024 — En cours » (`data.ts:247`) | **Deux entrées, deux dates différentes** |
| Bac 2024 | `TIMELINE` « Fin de formation secondaire », 2024 (`data.ts:212`) | `EDUCATION` « BACCALAUREAT C », 2024 (`data.ts:251`) | Même événement, formulé différemment |
| Primaire 2017 | `TIMELINE` « Fin de formation primaire », 2017 (`data.ts:225`) | `EDUCATION` « CEP », **2023** (`data.ts:268`) | **5 ans d'écart** : le CEP ne peut pas être en 2023 si le primaire finit en 2017 |

### E.3 Incohérences de dates et de chronologie

| Élément | Date affichée | Problème |
|---|---|---|
| CEP | 2023 | Incompatible avec fin du primaire 2017 **et** avec le BEPC 2021 (le CEP précède le BEPC) |
| BEPC | 2021 | Cohérent avec un CEP ~2017 |
| Probatoire | 2023 | Cohérent (2 ans après le BEPC) |
| Baccalauréat | 2024 | Cohérent (1 an après le Probatoire) |
| Cycle ingénieur | « 2024-2026 » et « 2024 — En cours » | Deux formats ; « 2024-2026 » suggère une fin en 2026 alors que le cycle est en cours |
| Stage CAMTEL | 2026 | Cohérent avec « en cours » |
| Stage Mbaho Automobile | 2025 | À confirmer (durée, nature) |
| Projet associatif | 2023 | **Incohérent** : en 2023 tu étais en Terminale (Bac 2024). Un projet d'admin réseau associatif à cette date est possible mais à confirmer |
| « Premiers pas — Développement » | 2022 | À confirmer |
| Naissance | 2007 | Cohérent avec 19 ans en 2026 **si** la date est exacte |

### E.4 Structure cible (rappel de ta décision)

1. **Parcours** — expériences uniquement : stages CAMTEL, Mbaho Automobile, projet associatif d'admin réseau, autodidacte. Antichronologique.
2. **Éducation** — académique uniquement, une entrée par diplôme : Cycle ingénieur SUP'PTIC (2024 – en cours), Baccalauréat C, Probatoire C, BEPC, CEP. Dates corrigées.
3. **Formations & certifications** — statut réel (obtenue / en cours / date).
4. Numérotation continue des sections, sans section orpheline.

### E.5 Impact sur les composants

- `components/timeline.tsx` : devra afficher uniquement `TIMELINE` (expériences).
- `components/writing-certs.tsx` : doit être **scindé** — les articles (`POSTS`) sortent, `EDUCATION` devient sa propre section numérotée, `CERTS` reste.
- `app/page.tsx` : ordre des sections à revoir (Éducation avant Parcours, ou l'inverse — je recommande Parcours puis Éducation puis Formations).
- `NAV_LINKS` : ajouter les entrées Éducation / Formations, corriger `067`.

---

## F. Questions — informations dont j'ai besoin

> Réponds par numéro. « À CONFIRMER » restera affiché tel quel si tu ne réponds pas ; je ne remplirai rien d'inventé.

**Identité et coordonnées**
1. **Date de naissance** exacte (pour valider « 19 ans » et l'entrée « Naissance » de la frise) ?
2. **Localisation à afficher** : Douala, Yaoundé, ou « Yaoundé / Douala » ? Quel fuseau (Africa/Douala = GMT+1) ? Es-tu actuellement en France ou au Cameroun ?
3. **LinkedIn** : URL exacte (ou suppression de l'icône) ? **Twitter/X** : URL exacte (ou suppression) ? Garde-t-on `evijoevijo371@gmail.com` comme email public ?

**Repos et projets**
4. **`laundryservice` (privé)** : (a) le passer public, (b) le garder privé et l'afficher comme étude de cas sans code, ou (c) ne pas l'afficher ? Peux-tu me fournir un accès (token) pour que je le lise ?
5. **`voyage`** : je le présente comme **maquette front-end** (pas de back-end). Confirmes-tu ? As-tu une démo en ligne ?
6. **`balindi-awards`** : quelle est l'**URL publique** (« lien stable ») ? Le site est-il toujours en ligne ? Puis-je reprendre la description GitHub existante ?
7. **`mcwallet`** : as-tu une démo en ligne ? La description que je propose est : « Portefeuille électronique multi-devises (Django REST + React) : comptes par devise, dépôts/retraits validés par un administrateur, conversions au taux configuré. » Valides-tu ?
8. **`terraform-aws` et `CamTrustBank`** : ce sont des TP de cours. Les afficher dans le portfolio (catégorie « Travaux académiques ») ou les exclure ?
9. **`laundryservice`** : quel est son sujet réel (blanchisserie ?) et sa stack ?

**Collaborations**
10. **Carburflow** (stage CAMTEL) : où est le code ? Puis-je créer un repo **privé** ? Quelle est la stack réelle ? Que fait exactement l'outil ?
11. **GBLrecover** (stage CAMTEL) : idem. Est-ce un projet distinct de Carburflow ou le même livrable ?
12. **ClubInfo** : où est le code (repo d'équipe, autre compte) ? Repo privé ou public ? Stack réelle (Supabase ? Next.js ?) ?

**Compétences et positionnement**
13. **Compétences à confirmer** : Cisco IOS, BGP/OSPF, VLAN/VPN, Juniper, pfSense, Wireshark, Python, Flask, Scapy, Ansible, Node.js, React/Next.js, TypeScript, API REST, Linux (Debian/Ubuntu), Arch, WSL2, Docker, Proxmox, VMware, Git/GitHub Actions, HTML/CSS/JS, PHP, Java. **Lesquelles as-tu réellement pratiquées** (cours, stage, projet perso) ? Lesquelles retirer ?
14. **Section « Services »** et mention « Disponible pour missions » : on garde (prestation freelance assumée), on reformule en « Ce que je sais faire », ou on supprime ?
15. **Témoignages (5)** : chacun est-il réel, avec l'accord de la personne ? Précise pour : NGAHIBI ABBE Alain Didier, NJIMONGBA Abdoul Rahim, SASSA Therence, NJANTOU MBAHO Marie Juliette, MBAHO Lezin Gilbert. Ceux non confirmés seront retirés.

**Contenu personnel**
16. **Frise** : je recommande de **retirer** « Naissance du prodige » (2007) et l'événement du décès de ta mère (2017) de la section Parcours, et de garder « All for my mum » dans le footer. Tu confirmes, ou tu préfères les garder (dans ce cas je les rends sobres et factuels) ?
17. **Articles (3)** : en as-tu réellement écrit un ? Si oui, fournis les URLs ; sinon je supprime la section.
18. **Fichier `connexion paul kamga`** dans `dailymobile` : contient-il des identifiants/mots de passe ? Je recommande de le supprimer du repo **et de changer les mots de passe concernés**. Confirmes-tu ? (Je ne l'ai pas ouvert.)
19. **`.venv/` versionné** dans `dailymobile` et `mcwallet` : je le retire des repos (et ajoute `.venv/`, `__pycache__/`, `*.pyc` au `.gitignore`) ? Cela réécrit l'historique si on veut vraiment alléger — je propose un simple commit de suppression sans réécriture.
20. **DailyMobile** : as-tu une **vraie capture d'écran** de l'application qui tourne, ou une URL de démo ? Sinon la carte n'aura pas d'image.
21. **Doctorat/diplômes** : les dates Bac 2024, Probatoire 2023, BEPC 2021, CEP (2017 ?) sont-elles exactes ? Le CEP est-il bien en 2017 ?

---

## G. Plan de Phase 2 (à valider avec cet audit)

1. Branche `portfolio-cleanup` (aucun travail sur `main`).
2. **Sections** : scinder `writing-certs.tsx` en Éducation / Formations & certifications ; nettoyer `TIMELINE` (expériences seules) ; renuméroter 01→09 ; corriger `NAV_LINKS` (`067`, entrées manquantes).
3. **Projets** : 6 repos à créer (`netpulse`, `tunnelforge`, `meshsense`, `gridboard`, `netcli`, `homelab`) — README + `docs/` (architecture Mermaid, specs, choix techniques, roadmap, plan de tests, CONTRIBUTING) + squelette honnête + badge « en conception » ; ajout des repos réels (`mcwallet`, `voyage`, `balindi-awards`, `dailymobile`, et `terraform-aws`/`CamTrustBank` selon Q8) ; collaborations selon Q10–Q12.
4. **Mockdata** : traiter les 22 points de la section D (suppression par défaut, remplacement si donnée fournie).
5. **Cohérence** : tester chaque URL, aligner noms/descriptions/stacks portfolio ↔ repos, compléter README de `dailymobile` (renommer `READ.md` → `README.md`), `voyage`, `balindi-awards`, `laundryservice`.
6. **Phase 3** : build + typecheck, contrôle accessibilité de base, vérification secrets, `RAPPORT_FINAL.md`, push de `portfolio-cleanup`.

**Je m'arrête ici.** Aucune écriture n'a été effectuée, ni localement (hors ce fichier `AUDIT.md`), ni sur GitHub.
