# Design — Oikos

Charte graphique d'Oikos : couleurs, typographie, espacements, formes et composants. Elle s'applique au frontend (bonus), aux documents du projet et aux supports de présentation.

- **Maquette de référence :** [maquettes/maquette-proposition.html](maquettes/maquette-proposition.html). Elle montre les deux thèmes, avec un bouton Clair / Sombre.
- **Écarts avec la maquette :** depuis le 23.12.2026, le citron est devenu bleu et les titres sont en Inter Tight. En cas de différence, ce document fait foi.
- **Ancienne direction :** [maquettes/maquette-charte.html](maquettes/maquette-charte.html), fond blanc et orange `#EA5202`, gardée pour archive.
- **Tokens :** [`frontend/src/assets/styles/tokens.css`](../frontend/src/assets/styles/tokens.css) reprend les valeurs de la section 10.

> Tous les contrastes indiqués ont été calculés selon la formule WCAG 2.2. Les seuils sont 4.5:1 pour le texte courant, 3:1 pour le grand texte (≥ 24 px, ou ≥ 19 px en gras) et 3:1 pour les éléments d'interface (bordures de champs, traits de graphique, focus).

---

## 1. Principes

1. **Mat et calme.** Oikos est un outil de gestion financière : pas d'effets « spatiaux » (halos, verre dépoli, lueurs). Les surfaces sont mates et pleines, avec un grain à peine perceptible.
2. **Une couleur, un sens.** Quatre couleurs vives seulement, chacune avec un rôle précis (section 2.3). Tout le reste est neutre, pour que les chiffres ressortent.
3. **Les chiffres d'abord.** Oikos répond à des questions (« combien ? », « quand ? ») : la réponse s'affiche en très grand, le détail vient ensuite.
4. **Chaleureux et précis.** Grandes typographies expressives et coins arrondis pour le ton, chiffres alignés et lisibles pour la précision.
5. **Deux thèmes, mêmes règles.**
   - **Clair :** papier crème mat.
   - **Sombre :** graphite mat.

   Chaque couleur a une version par thème, et toutes passent WCAG AA.

### Mise en page bento

L'écran principal est une grille de tuiles de tailles différentes (*bento*). La tuile la plus grande porte la réponse principale : l'année d'achat. Les autres tuiles détaillent cette réponse :

- les fonds propres ;
- le coût mensuel ;
- la règle 50/30/20 ;
- les échéances ;
- la projection.

---

## 2. Couleurs

### 2.1 Surfaces et texte

| Rôle | Token | Clair | Sombre |
|---|---|---|---|
| Fond de page | `--bg` | `#F2EFE9` papier crème | `#121212` graphite |
| Carte / tuile | `--card` | `#FBFAF7` | `#1B1B1B` |
| Texte principal | `--text` | `#1A1918` (16.8:1) | `#F2F2F2` (15.4:1) |
| Texte secondaire | `--mute` | `#5F5B55` (6.5:1) | `#A3A3A3` (6.8:1) |
| Texte tertiaire, axes | `--dim` | `#6B665F` (5.5:1) | `#8A8A8A` (5.0:1) |
| Bordures | `--stroke` | `#1A1918` à 10 % | `#FFFFFF` à 8 % |
| Fonds discrets (lignes, pastilles) | `--soft` | `#1A1918` à 5 % | `#FFFFFF` à 5 % |
| Pistes de barres | `--track` | `#1A1918` à 8 % | `#FFFFFF` à 8 % |

Contrastes mesurés sur `--card`.

### 2.2 Couleurs vives

Chaque couleur vive existe en deux variantes :

- **aplat** (`--orange`, `--amber`, `--blue`, `--red`) : fonds de boutons, barres, badges, avec du texte `--on-accent` dessus ;
- **encre** (`--*-ink`) : texte et traits posés directement sur une carte.

En sombre, l'aplat et l'encre sont identiques. En clair, l'encre est plus foncée pour rester lisible sur le papier.

| Couleur | Aplat | Encre clair | Encre sombre | Texte sur l'aplat |
|---|---|---|---|---|
| Orange | `#FF5A1F` | `#C2410C` (5.0:1) | `#FF5A1F` (5.5:1) | `--on-accent` (5.6 / 6.0:1) |
| Ambre | `#FFB020` | `#A15C00` (5.0:1) | `#FFB020` (9.4:1) | `--on-accent` (9.6 / 10.2:1) |
| Bleu | `#7CC4E8` | `#0F5F86` (6.7:1) | `#7CC4E8` (9.0:1) | `--on-accent` (9.1 / 9.7:1) |
| Rouge | clair `#C8243F`, sombre `#FF5C7A` | `#C8243F` (5.3:1) | `#FF5C7A` (5.8:1) | `--on-red` : blanc en clair (5.6:1), `#121212` en sombre (6.3:1) |

`--on-accent` vaut `#1A1918` en clair et `#121212` en sombre. **Jamais de texte blanc sur l'orange, l'ambre ou le bleu** : le blanc sur `#FF5A1F` ne fait que 3.1:1.

### 2.3 Une couleur, un sens

| Couleur | Sens |
|---|---|
| **Orange** | La maison et les actions : bouton principal, objectif immobilier, seuil des 20 %. Aussi les **besoins** dans la règle 50/30/20. |
| **Ambre** | Les **envies** et l'attention (factures à venir, mois de pic, règle non remplie). |
| **Bleu** | L'**épargne** : fonds propres, projection. Complémentaire de l'orange, il a remplacé un citron qui jurait avec lui. |
| **Rouge** | Les **alertes uniquement** : facture en retard, erreur, suppression. |

- **Une dépense n'est pas une alerte :** elle s'affiche en `--text` avec un signe −, jamais en rouge.
- **Proportions :** environ 85 % de neutres, 15 % de couleurs vives.

### 2.4 Dégradé signature

**Orange → ambre**, de gauche à droite (`linear-gradient(100deg, var(--grad-a), var(--grad-b))`). Ce sont deux couleurs voisines, comme un lever de soleil.

| | Départ `--grad-a` | Arrivée `--grad-b` | Contraste minimal |
|---|---|---|---|
| Clair | `#D9480F` | `#C77700` | 3.0:1 sur le papier, réservé au grand texte |
| Sombre | `#FF5A1F` | `#FFB020` | 5.5:1 |

Le dégradé ne s'applique qu'à **trois éléments** :

- l'année d'achat (« 2031 ») ;
- le mot en italique du titre d'accueil (« approche. ») ;
- le point du logo.

Il n'est jamais utilisé sur du texte courant ni sur un fond.

### 2.5 Neutres de graphique

| Token | Clair | Sombre | Usage |
|---|---|---|---|
| `--line-2` | `#8C877F` (3.4:1) | `#8A8A8A` (5.0:1) | Scénarios secondaires, bordure des champs |
| `--bar` | `#1A1918` à 10 % | `#FFFFFF` à 12 % | Barres neutres |
| `--grid` | `#1A1918` à 8 % | `#FFFFFF` à 7 % | Quadrillage |
| `--ring-a` → `--ring-b` | `#0F5F86` → `#4FA8D1` | `#7CC4E8` → `#4FA8D1` | Anneau des fonds propres |

### 2.6 Texture

- **Grain mat** sur les deux thèmes (bruit fin, opacité 3 % en sombre, 6 % en clair). Il donne l'aspect mat sans se voir.
- **Papier** en clair uniquement : de longues fibres horizontales (14 %) et des mouchetures (35 %), de couleur brun chaud.
- **Cartes en clair :** légèrement transparentes (82 %), pour que le papier se devine à travers. En sombre, elles sont opaques.
- **Interdits :** halo coloré, flou d'arrière-plan sur les cartes, lueur (`box-shadow` ou `drop-shadow` colorés).

---

## 3. Typographie

### 3.1 Familles

Quatre familles, chacune avec un rôle unique, toutes sur Google Fonts sous licence libre.

| Famille | Rôle | Graisses |
|---|---|---|
| **[Unbounded](https://fonts.google.com/specimen/Unbounded)** | Très grands chiffres : année, pourcentage, total du mois, logo | 800, 900 |
| **[Inter Tight](https://fonts.google.com/specimen/Inter+Tight)** | Titres de page et de tuile | 500, 600, 700 |
| **[Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif)** *italique* | Un ou deux mots d'émotion par titre (« *approche.* », « *une maison.* ») | 400 |
| **[Inter](https://fonts.google.com/specimen/Inter)** | Texte, boutons, libellés, **montants**, tableaux, axes de graphique | 400, 500, 600, 700 |

> Les montants courants utilisent **Inter avec chiffres tabulaires** (`font-variant-numeric: tabular-nums`). Une police à chasse fixe (*monospace*) a été écartée : elle est trop peu lisible pour des montants avec apostrophes.

### 3.2 Échelle typographique

| Style | Famille | Taille / interlignage | Graisse | Approche | Usage |
|---|---|---|---|---|---|
| `year` | Unbounded | 120 → 248 px / 0.82 | 900 | −0.07em | L'année d'achat (dégradé) |
| `display` | Inter Tight | 38 → 72 px / 1.04 | 600 | −0.045em | Titre d'accueil |
| `amount-xl` | Unbounded | 44 → 64 px / 1.0 | 800 | −0.055em | Total du mois, pourcentage de l'anneau |
| `h2` | Inter Tight | 26 px / 1.2 | 500 | −0.02em | Question principale d'une tuile |
| `h3` | Inter Tight | 24 px / 1.2 | 600 | −0.02em | Titre de tuile |
| `body` | Inter | 16 px / 1.5 | 400 | 0 | Texte courant (**jamais moins pour un paragraphe**) |
| `small` | Inter | 14–15 px / 1.4 | 400–500 | 0 | Textes secondaires, navigation |
| `label` | Inter | 13 px / 1.0 | 600, MAJUSCULES | +0.08em | Étiquette de tuile (« FONDS PROPRES ») |
| `tag` | Inter | 11 px / 1.0 | 700, MAJUSCULES | +0.04em | Badges (« EN RETARD ») |
| `num` | Inter | 15–20 px | 500–600 | −0.01em | Montants, valeurs |
| `axis` | Inter | 11 px | 400 | 0 | Axes de graphique |

Les tailles « A → B » sont fluides (`clamp()`) entre mobile et desktop.

### 3.3 Règles

- **Une seule accentuation serif par titre**, toujours en fin de phrase : « Trois chemins, *une maison.* ».
- **Casse :** casse de phrase pour les titres et boutons. Les majuscules sont réservées aux étiquettes `label` et `tag`, toujours avec une approche positive.
- **Longueur de ligne :** 45 à 75 caractères (`max-width: 30em` pour les textes de tuile).
- **Logo :** `oikos` en minuscules, Unbounded 800, approche −0.04em, suivi d'un point rond de 9 px en dégradé orange → ambre.

### 3.4 Montants

- **Police :** Inter avec chiffres tabulaires (`.num`). Unbounded uniquement pour les montants géants.
- **Toujours signés :**
  - **+1’250.00 CHF** pour un revenu ou un gain, en `--blue-ink` ;
  - **−1’250.00 CHF** pour une dépense, en `--text`.

  Le signe porte le sens, pas la couleur seule : c'est ce qui rend les montants lisibles par les personnes daltoniennes.
- **Vrai signe moins `−` (U+2212)**, pas le tiret `-` : il a la même largeur que le `+`.
- **Format suisse** (`Intl.NumberFormat('fr-CH', { style: 'currency', currency: 'CHF' })`) :
  - apostrophe comme séparateur de milliers ;
  - point décimal ;
  - 2 décimales.
- **Arrondis :** « 144’000 CHF » pour un objectif ou une projection, « 144k » sur un axe.
- **Alignement :** à droite dans les listes et tableaux.

---

## 4. Espacements

### 4.1 Échelle

Grille de base de **4 px**. Toutes les marges, tous les espacements internes et toutes les hauteurs sont des multiples de 4.

| Token | Valeur | Usage typique |
|---|---|---|
| `--space-1` | 4 px | Icône ↔ texte dans un badge |
| `--space-2` | 8 px | Éléments d'un même groupe, pastille ↔ étiquette |
| `--space-3` | 12 px | Écart entre tuiles sur mobile, lignes de liste |
| `--space-4` | 16 px | Écart entre tuiles, marge latérale mobile |
| `--space-5` | 20 px | Espacement interne d'une tuile sur mobile |
| `--space-6` | 24 px | Écart entre groupes dans une tuile |
| `--space-7` | 28 px | Espacement interne d'une tuile sur desktop |
| `--space-8` | 32 px | Marge latérale desktop |
| `--space-12` | 48 px | Marge haute de l'intro (mobile) |
| `--space-16` | 64 px | Écart entre grandes sections |
| `--space-18` | 72 px | Marge haute de l'intro (desktop) |

### 4.2 Règle de proximité

Plus deux éléments sont liés, plus ils sont proches. L'espace à **l'extérieur** d'un groupe est toujours plus grand que l'espace à **l'intérieur** :

- dans un groupe : 8–12 px ;
- entre tuiles : 16 px ;
- entre sections : 64 px.

### 4.3 Grille

| Écran | Largeur | Colonnes | Écart | Marge latérale | Disposition |
|---|---|---|---|---|---|
| Mobile | < 720 px | 1 | 12 px | 16 px | Une tuile par ligne |
| Tablette | 720 – 1079 px | 12 | 16 px | 32 px | Grandes tuiles sur toute la largeur, petites par deux |
| Desktop | ≥ 1080 px | 12 | 16 px | 32 px | Bento complet (8 + 4, 7 + 5, 5 + 7) |

- **Largeur maximale du contenu :** 1240 px.
- **Formulaires :** largeur maximale 480 px, une seule colonne.

---

## 5. Formes

### 5.1 Rayons

| Token | Valeur | Usage |
|---|---|---|
| `--radius-sm` | 8 px | Haut des barres de graphique |
| `--radius-md` | 14 px | Pastille de date, champs de saisie |
| `--radius-lg` | 18 px | Lignes de liste |
| `--radius-xl` | 28 px | Tuiles (24 px sur mobile) |
| `--radius-full` | 9999 px | Boutons, badges, navigation, sélecteurs, pistes de barres |

> **Rayons imbriqués :** le rayon intérieur = rayon extérieur − espacement interne. Sinon les coins paraissent « décollés ».

### 5.2 Élévation

Interface **plate** : pas d'ombre portée. Les tuiles se distinguent par leur fond (`--card`) et une bordure de 1 px (`--stroke`).

Seule exception : la **navigation flottante**, qui reste en haut au défilement. Elle a un fond presque opaque (`--nav-bg`) et un flou léger de 12 px, pour rester lisible au-dessus du contenu.

### 5.3 Icônes

[Lucide](https://lucide.dev) (libre) : trait de 2 à 2.5 px, extrémités arrondies. Tailles 14, 18 et 24 px. Une icône seule (sans texte) a toujours un `aria-label`.

### 5.4 Mouvement

| Animation | Durée | Courbe |
|---|---|---|
| Apparition des tuiles (montée de 16 px + fondu, décalées de 50 à 100 ms) | 800 ms | `cubic-bezier(.2, .8, .2, 1)` |
| Barres qui poussent depuis le bas | 1000 ms | idem |
| Remplissage de l'anneau + compteur | 1600 ms | idem |
| Tracé des courbes de projection | 1800 ms | idem |
| Glissement du sélecteur de scénario | 450 ms | idem |
| Survol, changement de thème | 200–400 ms | `ease` |

Avec `prefers-reduced-motion: reduce`, toutes les animations sont désactivées et le contenu s'affiche directement.

---

## 6. Composants

### 6.1 Boutons

| Variante | Fond | Texte | Bordure | Survol |
|---|---|---|---|---|
| Principal | `--orange` | `--on-accent` | — | luminosité +8 % |
| Secondaire | `--soft` | `--text` | 1 px `--stroke` | bordure `--line-2` |
| Discret | transparent | `--orange-ink` | — | fond `--soft` |
| Discret danger | transparent | `--red-ink` | — | fond `--soft` |
| Danger | `--red` | `--on-red` | — | luminosité −8 % |

- **Dimensions :** hauteur 48 px (44 px dans la navigation), espacement horizontal 20–24 px, `--radius-full`. Texte Inter 15–16 px, graisse 700.
- **Zone cliquable :** 44 × 44 px minimum.
- **Un seul bouton principal par écran.**
- **Discret danger :** le lien « Supprimer », qui ouvre la confirmation.
- **Danger :** uniquement dans cette confirmation.

### 6.2 Focus et sélecteurs

- **Focus** sur tous les éléments interactifs :

  ```
  outline: 2px solid var(--orange-ink);
  outline-offset: 3px;
  ```

  Il est visible au clavier (`:focus-visible`) et **jamais supprimé**.
- **Sélecteur segmenté** (scénarios Prudent / Réaliste / Favorable, thème Clair / Sombre) :
  - piste `--seg-bg` en `--radius-full` ;
  - une pastille `--knob` glisse sous l'option active, dont le texte passe en `--knob-text` ;
  - chaque option est un `<button aria-pressed>`.

### 6.3 Champs de saisie

- **Dimensions :** hauteur 48 px, `--radius-md`, fond `--card`, espacement interne 16 px. Texte 16 px : avec 16 px, iOS ne zoome pas sur le champ.
- **Bordure :** 1 px `--line-2` (3.4:1 en clair, 5.0:1 en sombre).
- **Libellé :** toujours visible au-dessus du champ (`small`, graisse 600). Le texte indicatif (*placeholder*) ne remplace jamais un libellé.
- **Montants :** saisis en Inter avec chiffres tabulaires.
- **Erreur :**
  - bordure `--red-ink` ;
  - sous le champ, une icône et un message en `--red-ink` qui dit **quoi faire** (« Indique une date qui existe »).

### 6.4 Tuiles (cartes)

- **Forme :** fond `--tile-bg`, bordure 1 px `--stroke`, `--radius-xl`. Espacement interne 28 px (20 px sur mobile).
- **Étiquette :** en haut de chaque tuile, une étiquette `label` précédée d'un carré de 8 px de la couleur du sujet :
  - orange pour la maison ;
  - bleu pour l'épargne ;
  - ambre pour les factures à venir ;
  - neutre (`--text`) quand la tuile ne parle d'aucun de ces sujets, ou de tous (charges, 50/30/20) ;
  - rouge seulement pour une erreur.
- **Tuile héros :**
  - l'année en `year` avec le dégradé ;
  - la phrase d'explication en `--mute` avec les valeurs clés en gras `--text` ;
  - le sélecteur de scénario.

### 6.5 Badges et pastilles

- **Badge :**
  - `tag` (11 px, 700, majuscules), espacement 5 × 8 px, `--radius-full`, sur une seule ligne (`white-space: nowrap`) ;
  - en retard : fond `--red`, texte `--on-red` ;
  - bientôt dû : fond `--amber`, texte `--on-accent`.
- **Pastille d'information** (date du jour, prix du bien) :
  - hauteur 32 px, fond `--soft`, bordure `--stroke`, texte 14–15 px ;
  - un montant s'écrit en Inter.
- **Carré de catégorie :** 8 px, rayon 2 px, de la couleur du type :
  - besoin = orange ;
  - envie = ambre ;
  - épargne = bleu.

### 6.6 Barre de progression et anneau

- **Barre :**
  - hauteur 14 px, piste `--track`, remplissage de la couleur du sujet, `--radius-full` ;
  - repère « idéal » : trait vertical de 2 px en `--text` qui dépasse de 5 px en haut et en bas ;
  - la valeur est **toujours** écrite en texte au-dessus (« 59 % idéal 50 »).
- **Anneau des fonds propres :**
  - trait de 16 px, piste `--track`, arc en dégradé `--ring-a` → `--ring-b`, extrémités arrondies ;
  - au centre, le pourcentage en `amount-xl`, le signe % en `--blue-ink` ;
  - sous l'anneau : épargné / objectif en Inter.

### 6.7 Factures à venir

Chaque facture est une ligne sur fond `--soft` en `--radius-lg` :

- une **pastille de date** (52 × 52 px, `--radius-md`, jour en Unbounded 20 px, mois en Inter 10 px majuscules) ;
- le nom et la fréquence ;
- le montant signé à droite.

| Échéance | Indicateur |
|---|---|
| Plus de 7 jours | Fréquence en texte `--mute` |
| 7 jours ou moins | Badge ambre « Dans 3 jours » |
| Dépassée | Badge rouge « En retard » et bordure rouge à 40 % sur la ligne |

### 6.8 États vides, chargement et erreurs

- **État vide :**
  - une phrase qui explique et une action (« Aucune charge pour l'instant. Ajoute ton loyer pour commencer. » + bouton principal) ;
  - jamais une tuile vide.
- **Chargement :** blocs `--soft` à la forme du contenu (*skeleton*), sans roue qui tourne.
- **Erreur serveur :** tuile avec étiquette rouge, message humain et bouton « Réessayer ».

### 6.9 Navigation

- **Barre flottante :** pilule de 64 px de haut, collée en haut de l'écran à 16 px.
- **Contenu :** logo, liens (page active en `--knob` / `--knob-text`), sélecteur de thème, bouton principal.
- **Sur mobile :**
  - les liens passent dans un menu ;
  - le sélecteur de thème n'affiche que ses icônes ;
  - le bouton principal n'affiche que son icône `+`.

---

## 7. Graphiques

### 7.1 Coût mensuel lissé

- **Barres :** 12 barres verticales, une par mois, pour les sorties réelles.
  - Les mois « normaux » sont en `--bar`.
  - Les **pics** (plus de 10 % au-dessus de la moyenne) sont en dégradé ambre vertical (attention).
- **Moyenne lissée :** une ligne pointillée de 2 px en `--text` la marque, avec l'étiquette « moyenne lissée » en pastille `--knob`.
- **Message :** les factures tombent en pics, Oikos les lisse.

### 7.2 Règle 50/30/20

- **Trois barres de progression** (6.6) :
  - besoins en orange ;
  - envies en ambre ;
  - épargne en bleu.
- **Repère :** chaque barre porte son repère « idéal » (50, 30, 20).
- **Valeurs :** pourcentage réel en gras et idéal en `--mute`, écrits au-dessus.

### 7.3 Projection en 3 scénarios

- **Réaliste**, le scénario mis en avant :
  - ligne pleine de 3.5 px en `--blue-ink` ;
  - zone dessous en dégradé `--blue`, de 35 % à 0 %.
- **Prudent et favorable :** lignes de 1.5 px en `--line-2`, pointillées 4/5.
- **Sélecteur :** le scénario choisi dans la tuile héros passe en couleur, les autres en gris.
- **Seuil des 20 % :** ligne pointillée 6/6 de 1.5 px en `--orange-ink`, libellée « 20 % du prix · 144k ».
- **Année d'atteinte :**
  - point de 7 px en `--blue` cerclé de `--blue-ink` ;
  - au-dessus, une pastille bleu avec l'année en `--on-accent`.
- **Étiquetage direct** en bout de ligne (« Prudent », « Réaliste » en gras, « Favorable »), sans légende séparée.

### 7.4 Règles communes

- **Quadrillage :** horizontal seulement, en `--grid`. Pas de cadre autour du graphique.
- **Axes :** Inter 11 px en `--dim`. Montants abrégés (« 120k »), une année sur deux.
- **Interdits :** pas de 3D, pas d'ombre, pas de lueur.
- **Titre :** chaque graphique a un titre qui dit **la conclusion**, pas seulement le sujet. Il a aussi une alternative en texte (`aria-label` ou tableau) pour les lecteurs d'écran.
- **Couleurs des données en JavaScript :** les tracés lisent les tokens (`getComputedStyle(...).getPropertyValue('--blue-ink')`) et sont redessinés au changement de thème.

---

## 8. Rédaction

- **Ton :** tutoiement, ton décontracté, positif et précis. « Salut Ruben, ta maison *approche.* » plutôt que « Objectif non atteint ».
- **Style :** phrases courtes, verbes d'action sur les boutons (« Ajouter une charge », pas « Valider »).
- **Typographie française :**
  - espace insécable avant `: ; ! ?` et à l'intérieur des guillemets « » ;
  - espace fine insécable avant `%` (« 64 % ») ;
  - points de suspension `…` en un seul caractère.
- **Dates :** « Mercredi 11 novembre 2026 » en en-tête, « 14 nov. » dans les listes, « 23.12.2026 » dans les tableaux.

---

## 9. Accessibilité — récapitulatif

| Paire | Clair | Sombre |
|---|---|---|
| Texte principal sur carte | 16.8:1 | 15.4:1 |
| Texte secondaire `--mute` sur carte | 6.5:1 | 6.8:1 |
| Texte tertiaire `--dim` sur carte | 5.5:1 | 5.0:1 |
| Encre orange / ambre / bleu sur carte | 5.0 / 5.0 / 6.7:1 | 5.5 / 9.4 / 9.0:1 |
| Rouge (texte) sur carte | 5.3:1 | 5.8:1 |
| Texte sur bouton orange | 5.6:1 | 6.0:1 |
| Texte sur badge ambre / bleu | 9.6 / 9.1:1 | 10.2 / 9.7:1 |
| Texte sur badge rouge | 5.6:1 | 6.3:1 |
| Dégradé de l'année (grand texte) | ≥ 3.0:1 | ≥ 5.5:1 |
| Trait secondaire `--line-2` (élément d'interface) | 3.4:1 | 5.0:1 |

Autres règles :

- **Couleur jamais seule** pour porter une information : un signe, un libellé, une valeur ou une icône l'accompagne toujours.
- **Taille minimale :** cibles tactiles d'au moins 44 × 44 px, texte courant d'au moins 16 px.
- **Navigation :** focus visible partout et ordre de tabulation logique.
- **Composants :** sélecteurs en `<button aria-pressed>`, graphiques avec `role="img"` et un `aria-label` qui donne la conclusion.
- **Langue :** `lang="fr-CH"` sur la page.
- **Mouvement :** `prefers-reduced-motion` respecté.
- **Thème :** `color-scheme` défini pour chaque thème (barres de défilement et contrôles natifs assortis).

---

## 10. Tokens CSS

Les mêmes valeurs se trouvent dans [`frontend/src/assets/styles/tokens.css`](../frontend/src/assets/styles/tokens.css). Si une valeur change, la modifier aux deux endroits.

Le thème se choisit avec l'attribut `data-theme` sur `<html>` : `clair` (par défaut dans le frontend) ou `sombre`.

```css
/* Thème sombre : graphite mat */
:root,
[data-theme="sombre"] {
  --bg: #121212;  --card: #1B1B1B;  --tile-bg: #1B1B1B;
  --text: #F2F2F2;  --mute: #A3A3A3;  --dim: #8A8A8A;
  --stroke: rgb(255 255 255 / .08);  --soft: rgb(255 255 255 / .05);
  --track: rgb(255 255 255 / .08);  --bar: rgb(255 255 255 / .12);  --grid: rgb(255 255 255 / .07);
  --orange: #FF5A1F;  --orange-ink: #FF5A1F;
  --amber: #FFB020;   --amber-ink: #FFB020;
  --blue: #7CC4E8;    --blue-ink: #7CC4E8;
  --red: #FF5C7A;     --red-ink: #FF5C7A;
  --on-accent: #121212;  --on-red: #121212;
  --grad-a: #FF5A1F;  --grad-b: #FFB020;
  --ring-a: #7CC4E8;  --ring-b: #4FA8D1;
  --line-2: #8A8A8A;
  --seg-bg: rgb(0 0 0 / .35);  --knob: #F2F2F2;  --knob-text: #121212;
  --nav-bg: rgb(27 27 27 / .92);
  --grain-op: .03;  --paper: none;
  color-scheme: dark;
}

/* Thème clair : papier crème mat */
[data-theme="clair"] {
  --bg: #F2EFE9;  --card: #FBFAF7;  --tile-bg: rgb(251 250 247 / .82);
  --text: #1A1918;  --mute: #5F5B55;  --dim: #6B665F;
  --stroke: rgb(26 25 24 / .1);  --soft: rgb(26 25 24 / .05);
  --track: rgb(26 25 24 / .08);  --bar: rgb(26 25 24 / .1);  --grid: rgb(26 25 24 / .08);
  --orange: #FF5A1F;  --orange-ink: #C2410C;
  --amber: #FFB020;   --amber-ink: #A15C00;
  --blue: #7CC4E8;    --blue-ink: #0F5F86;
  --red: #C8243F;     --red-ink: #C8243F;
  --on-accent: #1A1918;  --on-red: #FFFFFF;
  --grad-a: #D9480F;  --grad-b: #C77700;
  --ring-a: #0F5F86;  --ring-b: #4FA8D1;
  --line-2: #8C877F;
  --seg-bg: rgb(26 25 24 / .06);  --knob: #1A1918;  --knob-text: #FBFAF7;
  --nav-bg: rgb(251 250 247 / .9);
  --grain-op: .06;  --paper: block;
  color-scheme: light;
}

/* Valeurs communes */
:root {
  /* Typographie */
  --font-display: "Unbounded", system-ui, sans-serif;
  --font-title: "Inter Tight", system-ui, sans-serif;
  --font-sans: "Inter", system-ui, sans-serif;
  --font-serif: "Instrument Serif", Georgia, serif;
  --font-num: "Inter", system-ui, sans-serif;

  /* Espacements (base 4 px) */
  --space-1: 4px;   --space-2: 8px;   --space-3: 12px;  --space-4: 16px;
  --space-5: 20px;  --space-6: 24px;  --space-7: 28px;  --space-8: 32px;
  --space-12: 48px; --space-16: 64px; --space-18: 72px;

  /* Rayons */
  --radius-sm: 8px;  --radius-md: 14px;  --radius-lg: 18px;
  --radius-xl: 28px; --radius-full: 9999px;

  /* Mouvement */
  --ease: cubic-bezier(.2, .8, .2, 1);
  --duration-fast: 200ms;
  --duration-base: 450ms;
  --duration-slow: 800ms;
}
```

Polices à charger (dans `frontend/index.html`) :

```
https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@500..700&family=Inter:opsz,wght@14..32,400..700&family=Unbounded:wght@400..900&display=swap
```
