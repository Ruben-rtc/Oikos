# Design — Oikos

Charte graphique d'Oikos : couleurs, typographie, espacements, formes et composants. Elle s'applique au frontend (bonus), aux documents du projet et aux supports de présentation.

- **Direction actuelle (23.12.2026) :** des tuiles compactes, inspirées des widgets de [CoolDock](https://cooldock.app/). Ce document et le code font foi.
- **Autre proposition :** la branche `other-design-proposition` garde la version précédente (fond papier, année en dégradé). Sa maquette : [maquette-proposition.html](maquettes/maquette-proposition.html).
- **Ancienne direction :** [maquettes/maquette-charte.html](maquettes/maquette-charte.html), fond blanc et orange `#EA5202`, gardée pour archive.
- **Tokens :** [`frontend/src/assets/styles/tokens.css`](../frontend/src/assets/styles/tokens.css) reprend les valeurs de la section 10.

> Tous les contrastes indiqués ont été calculés selon la formule WCAG 2.2. Les seuils sont 4.5:1 pour le texte courant, 3:1 pour le grand texte (≥ 24 px, ou ≥ 19 px en gras) et 3:1 pour les éléments d'interface (bordures de champs, traits de graphique, focus).

---

## 1. Principes

1. **Des tuiles compactes.** Une tuile, une réponse. Peu de marge, peu de texte.
2. **La couleur montre où va l'argent.** Bleu, jaune, vert : besoins, envies, épargne. L'orange est la marque Oikos, jamais une donnée. Tout le reste est neutre (section 2.3).
3. **Les chiffres d'abord.** Le chiffre est grand et neutre, son libellé petit et gris.
4. **À plat.** Pas de dégradé, de texture, d'ombre ni de lueur.
5. **Deux thèmes, mêmes règles.** Sombre par défaut, clair au choix. Toutes les couleurs passent WCAG AA dans les deux.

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

| Rôle | Token | Sombre | Clair |
|---|---|---|---|
| Fond de page | `--bg` | `#0A0A0B` | `#DFDFE4` |
| Carte / tuile | `--card` | `#1A1A1C` | `#FFFFFF` |
| Texte principal | `--text` | `#F5F5F7` (16.0:1) | `#1A1A1C` (17.4:1) |
| Texte secondaire | `--mute` | `#A1A1A6` (6.8:1) | `#47474C` (9.2:1) |
| Texte tertiaire, axes | `--dim` | `#8E8E93` (5.3:1) | `#55555A` (7.4:1) |
| Bordures | `--stroke` | blanc à 7 % | noir à 14 % |
| Fonds discrets (lignes, pastilles) | `--soft` | blanc à 6 % | noir à 7 % |
| Pistes de barres | `--track` | blanc à 10 % | noir à 15 % |

Contrastes mesurés sur `--card`.

### 2.2 Couleurs vives

| Couleur | Token | Sombre | Clair | Usage |
|---|---|---|---|---|
| Bleu | `--besoin` | `#4CA8FF` | `#1F78E0` | Aplat : barre, point |
| Jaune | `--envie` | `#FFC72E` | `#F2AE00` | Aplat : barre, point |
| Vert | `--epargne` | `#34C77B` | `#12874F` | Aplat : barre, anneau |
| Vert (traits, texte) | `--epargne-ink` | `#34C77B` (7.9:1) | `#0A6B3C` (6.6:1) | Courbe, signe %, objectif par mois |
| Orange | `--marque` | `#FF5A1F` | `#FF5A1F` | Point du logo, bouton principal |
| Orange (texte) | `--marque-ink` | `#FF6B35` | `#C2410C` | Mot en italique des titres |
| Rouge | `--alerte` | `#FF5A5F` | `#C7263A` | Badge « En retard », bouton de suppression |
| Rouge (texte) | `--alerte-ink` | `#FF6B70` (6.3:1) | `#C7263A` (5.6:1) | Message d'erreur |

Le thème clair a ses propres teintes, plus foncées : les couleurs du thème sombre s'effacent sur du blanc.

Les tokens portent le nom de leur **sens**, pas de leur teinte. Le bleu, le jaune et le vert (en aplat) ne servent jamais à écrire : un libellé en `--text` les accompagne toujours.

### 2.3 Une couleur, un sens

Chaque franc du revenu a une destination, et chaque destination a sa couleur, partout dans le site.

| Couleur | Sens | Où |
|---|---|---|
| **Bleu** | Besoins | Répartition du revenu, barres des mois, point de catégorie |
| **Jaune** | Envies | Répartition du revenu, barres des mois, point de catégorie |
| **Vert** | Épargne | Répartition du revenu, anneau et barre des fonds propres, objectif par mois, courbe |
| **Rouge** | Problème | Facture en retard, erreur, confirmation de suppression |
| **Orange** | La marque Oikos | Point du logo, mot en italique des titres, bouton principal. Jamais dans une donnée |
| **Neutre** | Tout le reste | Autres textes et boutons, liens, navigation, repères, badges d'information |

- **Une dépense n'est pas un problème :** son montant est en `--text` avec un signe −, jamais en rouge.
- **Test :** si on ne peut pas dire « c'est bleu parce que c'est un besoin », l'élément doit être neutre.

### 2.4 Accent de titre

Le dernier mot du titre d'une page est en Instrument Serif italique, en `--marque-ink`. Dans une tuile, il garde la couleur du texte.

### 2.5 Neutres de graphique

| Token | Sombre | Clair | Usage |
|---|---|---|---|
| `--line-2` | `#8E8E93` (5.3:1) | `#6E6E73` (5.1:1) | Placements non choisis, bordure des champs |
| `--grid` | blanc à 6 % | noir à 13 % | Quadrillage |

---

## 3. Typographie

### 3.1 Familles

| Famille | Rôle | Graisses |
|---|---|---|
| **[Inter Tight](https://fonts.google.com/specimen/Inter+Tight)** | Titres, grands chiffres, logo | 600, 700 |
| **[Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif)** *italique* | Un ou deux mots par titre (« *ton budget.* ») | 400 |
| **[Inter](https://fonts.google.com/specimen/Inter)** | Texte, boutons, montants, tableaux, axes | 400, 500, 600, 700 |

> Les montants utilisent des **chiffres tabulaires** (`font-variant-numeric: tabular-nums`) pour s'aligner.

### 3.2 Échelle typographique

| Style | Famille | Taille / interlignage | Graisse | Approche | Usage |
|---|---|---|---|---|---|
| `year` | Inter Tight | 80 → 116 px / 0.95 | 700 | −0.04em | L'année d'achat |
| `display`, `page-title` | Inter Tight | 30 → 44 px / 1.1 | 600 | −0.03em | Titre de page (64 px sur la page de connexion) |
| `amount-xl` | Inter Tight | 34 → 42 px / 1.0 | 700 | −0.03em | Total du mois |
| `h2`, `h3` | Inter Tight | 18 px / 1.3 | 600 | −0.01em | Titre dans une tuile |
| `body` | Inter | 16 px / 1.5 | 400 | 0 | Texte courant |
| `small` | Inter | 13–15 px | 400–500 | 0 | Texte d'une tuile, navigation |
| `label` | Inter | 14 px / 1.2 | 500 | 0 | Étiquette de tuile, en gris |
| `tag` | Inter | 12 px / 1.1 | 600 | 0 | Badges |
| `axis` | Inter | 11 px | 400 | 0 | Axes de graphique |

### 3.3 Règles

- **Une seule accentuation serif par titre**, toujours à la fin : « Tes objectifs *d'achat.* ».
- **Casse :** casse de phrase partout, étiquettes et badges compris.
- **Longueur de ligne :** 45 à 75 caractères (`max-width: 30em` pour les textes de tuile).
- **Logo :** `oikos` en minuscules, Inter Tight 700, suivi d'un point orange de 7 px (`--marque`).

### 3.4 Montants

- **Police :** Inter avec chiffres tabulaires (`.num`). Inter Tight pour les grands montants.
- **Toujours signés :**
  - **+1’250.00 CHF** pour un revenu ou un gain ;
  - **−1’250.00 CHF** pour une dépense.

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

### 4.2 Règle de proximité

Plus deux éléments sont liés, plus ils sont proches. L'espace à **l'extérieur** d'un groupe est toujours plus grand que l'espace à **l'intérieur** :

- dans un groupe : 8–12 px ;
- entre tuiles : 10 px ;
- entre sections : 64 px.

### 4.3 Grille

| Écran | Largeur | Colonnes | Écart | Marge latérale | Disposition |
|---|---|---|---|---|---|
| Mobile | < 720 px | 1 | 10 px | 16 px | Une tuile par ligne |
| Tablette | 720 – 1079 px | 12 | 10 px | 32 px | Grandes tuiles sur toute la largeur, petites par deux |
| Desktop | ≥ 1080 px | 12 | 10 px | 32 px | Bento complet (5 + 3 + 4, 5 + 7, 12) |

- **Largeur maximale du contenu :** 1240 px.
- **Formulaires :** largeur maximale 480 px, une seule colonne.

---

## 5. Formes

### 5.1 Rayons

| Token | Valeur | Usage |
|---|---|---|
| `--radius-sm` | 4 px | Barres de graphique |
| `--radius-md` | 10 px | Boutons, champs, pastilles, navigation active |
| `--radius-lg` | 12 px | Lignes de liste, petites tuiles, sélecteurs |
| `--radius-xl` | 18 px | Tuiles, fenêtres, barre de navigation |
| `--radius-full` | 9999 px | Pistes de barres |

> **Rayons imbriqués :** le rayon intérieur = rayon extérieur − espacement interne. Sinon les coins paraissent « décollés ».

### 5.2 Élévation

Interface **plate** : pas d'ombre portée. Les tuiles se distinguent par leur fond (`--card`) et une bordure de 1 px (`--stroke`).

Seule exception : la **navigation flottante**, qui reste en haut au défilement. Elle a un fond presque opaque (`--nav-bg`) et un flou léger de 12 px, pour rester lisible au-dessus du contenu.

### 5.3 Icônes

[Lucide](https://lucide.dev) (libre) : trait de 2 à 2.5 px, extrémités arrondies. Tailles 14, 18 et 24 px. Une icône seule (sans texte) a toujours un `aria-label`.

### 5.4 Mouvement

| Animation | Durée | Courbe |
|---|---|---|
| Apparition des tuiles (montée de 8 px + fondu, décalées de 50 ms) | 600 ms | `cubic-bezier(.2, .8, .2, 1)` |
| Barres qui poussent depuis le bas | 1000 ms | idem |
| Remplissage de l'anneau + compteur | 1600 ms | idem |
| Tracé des courbes de projection | 1800 ms | idem |
| Glissement du sélecteur | 450 ms | idem |
| Survol, changement de thème | 200–400 ms | `ease` |

Avec `prefers-reduced-motion: reduce`, toutes les animations sont désactivées et le contenu s'affiche directement.

---

## 6. Composants

### 6.1 Boutons

| Variante | Fond | Texte | Bordure | Survol |
|---|---|---|---|---|
| Principal | `--marque` | `--on-marque` | — | opacité 88 % |
| Secondaire | `--soft` | `--text` | — | bordure `--line-2` |
| Discret | transparent | `--text` | — | fond `--soft` |
| Discret danger | transparent | `--mute` | — | texte `--alerte-ink`, fond `--soft` |
| Danger | `--alerte` | `--on-alerte` | — | luminosité −8 % |

- **Dimensions :** hauteur 44 px, espacement horizontal 14–18 px, `--radius-md`. Texte Inter 14 px, graisse 600.
- **Zone cliquable :** 44 × 44 px minimum.
- **Un seul bouton principal par écran.**
- **Discret danger :** le lien « Supprimer », qui ouvre la confirmation.
- **Danger :** uniquement dans cette confirmation.

### 6.2 Focus et sélecteurs

- **Focus** sur tous les éléments interactifs :

  ```
  outline: 2px solid var(--text);
  outline-offset: 3px;
  ```

  Il est visible au clavier (`:focus-visible`) et **jamais supprimé**.
- **Sélecteur segmenté** (placement Compte / Obligations / Actions, thème Clair / Sombre) :
  - piste `--seg-bg` en `--radius-lg` ;
  - une pastille `--knob` glisse sous l'option active, dont le texte passe en `--knob-text` ;
  - chaque option est un `<button aria-pressed>`.

### 6.3 Champs de saisie

- **Dimensions :** hauteur 48 px, `--radius-md`, fond `--card`, espacement interne 16 px. Texte 16 px : avec 16 px, iOS ne zoome pas sur le champ.
- **Bordure :** 1 px `--line-2` (3.4:1 en clair, 5.0:1 en sombre).
- **Libellé :** toujours visible au-dessus du champ (`small`, graisse 600). Le texte indicatif (*placeholder*) ne remplace jamais un libellé.
- **Montants :** saisis en Inter avec chiffres tabulaires.
- **Erreur :**
  - bordure `--alerte-ink` ;
  - sous le champ, une icône et un message en `--alerte-ink` qui dit **quoi faire** (« Indique une date qui existe »).

### 6.4 Tuiles (cartes)

- **Forme :** fond `--tile-bg`, bordure 1 px `--stroke`, `--radius-xl`. Espacement interne 20 px (16 px sur mobile).
- **Étiquette :** en haut de chaque tuile, une étiquette `label` qui dit ce que la tuile montre. Un point de 8 px la précède seulement si la tuile parle d'un type de dépense (besoins, envies) ou d'une erreur.
- **Tuile héros :**
  - l'année en `year` ;
  - la phrase d'explication en `--mute` avec les valeurs clés en gras `--text` ;
  - le choix du placement de l'épargne.

### 6.5 Badges et pastilles

- **Badge :**
  - `tag`, espacement 4 × 7 px, rayon 6 px, sur une seule ligne (`white-space: nowrap`) ;
  - en retard : fond `--alerte`, texte `--on-alerte` ;
  - information (bientôt dû, principal) : fond `--knob`, texte `--knob-text`.
- **Pastille d'information** (date du jour, prix du bien) :
  - hauteur 28 px, fond `--soft`, texte 13 px ;
  - un montant s'écrit en Inter.
- **Point de catégorie :** 8 px, suivi du nom de la catégorie, de la couleur du type :
  - besoin = bleu ;
  - envie = jaune ;
  - épargne = vert.

### 6.6 Barre de progression et anneau

- **Barre :**
  - hauteur 8 px, piste `--track`, remplissage de la couleur du sujet, `--radius-full` ;
  - repère « idéal » : trait vertical de 2 px en `--text` qui dépasse de 4 px en haut et en bas ;
  - la valeur est **toujours** écrite en texte au-dessus (« 59 % idéal 50 »).
- **Anneau des fonds propres :**
  - trait de 15 px, piste `--track`, arc en `--epargne`, extrémités arrondies ;
  - au centre, le pourcentage en Inter Tight 40 px, le signe % en `--epargne-ink` ;
  - sous l'anneau : déjà épargné / il faut, en Inter ;
  - puis l'objectif d'épargne par mois en `--epargne-ink`, avec un bouton « Modifier » qui ouvre un petit formulaire.

### 6.7 Factures à venir

Le total des 30 jours d'abord, puis les six premières factures. Chaque facture est une petite tuile sur fond `--soft` en `--radius-lg` :

- la **date** à gauche : jour en Inter Tight 22 px, mois en `--mute` ;
- à droite : le nom, le montant signé, la catégorie avec son point de couleur, puis le badge si besoin.

| Échéance | Indicateur |
|---|---|
| Plus de 7 jours | Rien de plus |
| 7 jours ou moins | Badge neutre « Dans 3 jours » |
| Dépassée | Badge rouge « En retard » et bordure rouge |

### 6.8 États vides, chargement et erreurs

- **État vide :**
  - une phrase qui explique et une action (« Aucune charge pour l'instant. Ajoute ton loyer pour commencer. » + bouton principal) ;
  - jamais une tuile vide.
- **Chargement :** blocs `--soft` à la forme du contenu (*skeleton*), sans roue qui tourne.
- **Erreur serveur :** tuile avec étiquette rouge, message humain et bouton « Réessayer ».

### 6.9 Navigation

- **Barre flottante :** barre de 60 px de haut en `--radius-xl`, collée en haut de l'écran à 16 px.
- **Contenu :** logo, liens (page active en `--knob` / `--knob-text`), sélecteur de thème, bouton principal.
- **Sur mobile :**
  - les liens passent dans un menu ;
  - le sélecteur de thème n'affiche que ses icônes ;
  - le bouton principal n'affiche que son icône `+`.

---

## 7. Graphiques

### 7.1 Coût mensuel lissé

- **Barres :** 12 barres verticales, une par mois, pour les sorties réelles.
  - Chaque barre empile les besoins (bleu) et les envies (jaune) du mois.
  - Une barre qui dépasse la moyenne se voit sans couleur spéciale.
- **Moyenne lissée :** une ligne pointillée de 1.5 px en `--text` la marque, avec l'étiquette « moyenne » en pastille `--knob`.
- **Message :** les factures tombent en pics, Oikos les lisse.

### 7.2 Règle 50/30/20

- **Trois barres de progression** (6.6) :
  - besoins en bleu ;
  - envies en jaune ;
  - épargne en vert.
- **Repère :** chaque barre porte son repère « idéal » (50, 30, 20).
- **Valeurs :** pourcentage réel en gras et idéal en `--mute`, écrits au-dessus.

### 7.3 Projection selon le placement

- **Placement choisi :**
  - ligne pleine de 2.5 px en `--epargne-ink`, au rendement moyen ;
  - bande en `--epargne` à 20 %, du rendement le plus bas au plus haut : on voit que le résultat n'est pas certain.
- **Les deux autres :** lignes de 1.5 px en `--line-2`, pointillées 4/5.
- **Sélecteur :** dans la tuile héros, avec le rendement, les années possibles et le risque écrits dessous. Le choix est gardé sur toutes les pages.
- **Seuil des 20 % :** ligne pleine de 1 px en `--text`, libellée « 144k à réunir (20 % du prix) » (« 144k » sur mobile).
- **Année d'atteinte :**
  - point de 5 px en `--epargne` cerclé de `--epargne-ink` ;
  - au-dessus, une pastille verte avec l'année en `--on-epargne`.
- **Étiquetage direct** en bout de ligne (« Compte », « Obligations », « Actions », le choisi en gras), sans légende séparée.

### 7.4 Règles communes

- **Quadrillage :** horizontal seulement, en `--grid`. Pas de cadre autour du graphique.
- **Axes :** Inter 11 px en `--dim`. Montants abrégés (« 120k »), une année sur deux.
- **Interdits :** pas de 3D, pas d'ombre, pas de lueur.
- **Titre :** chaque graphique a un titre qui dit **la conclusion**, pas seulement le sujet. Il a aussi une alternative en texte (`aria-label` ou tableau) pour les lecteurs d'écran.
- **Couleurs des données en JavaScript :** les tracés lisent les tokens (`getComputedStyle(...).getPropertyValue('--epargne-ink')`) et sont redessinés au changement de thème.

---

## 8. Rédaction

- **Ton :** tutoiement, ton décontracté, positif et précis. « Aucune charge pour l'instant. Ajoute ton loyer pour commencer. » plutôt que « Aucune donnée ».
- **Un titre dit ce que la page montre :** « Tes charges *par mois.* », pas un slogan. Si la phrase ne veut rien dire hors contexte, la réécrire.
- **Pas de jargon sans explication :** « 144k à réunir (20 % du prix) » plutôt que « seuil ».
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
| Texte principal sur carte | 17.4:1 | 16.0:1 |
| Texte secondaire `--mute` sur carte | 9.2:1 | 6.8:1 |
| Texte tertiaire `--dim` sur carte | 7.4:1 | 5.3:1 |
| Vert `--epargne-ink` sur carte | 6.6:1 | 7.9:1 |
| Rouge (texte) sur carte | 5.6:1 | 6.3:1 |
| Texte blanc sur bouton principal (gras) | 3.1:1 | 3.1:1 |
| Titre en `--marque-ink` sur fond | 3.9:1 | 7.0:1 |
| Texte sur badge rouge | 5.6:1 | 6.5:1 |
| Trait secondaire `--line-2` (élément d'interface) | 5.1:1 | 5.3:1 |

Autres règles :

- **Couleur jamais seule** pour porter une information : un signe, un libellé, une valeur ou une icône l'accompagne toujours.
- **Taille minimale :** cibles tactiles d'au moins 44 × 44 px, texte d'au moins 13 px (11 px sur les axes).
- **Navigation :** focus visible partout et ordre de tabulation logique.
- **Composants :** sélecteurs en `<button aria-pressed>`, graphiques avec `role="img"` et un `aria-label` qui donne la conclusion.
- **Langue :** `lang="fr-CH"` sur la page.
- **Mouvement :** `prefers-reduced-motion` respecté.
- **Thème :** `color-scheme` défini pour chaque thème (barres de défilement et contrôles natifs assortis).

---

## 10. Tokens CSS

Les mêmes valeurs se trouvent dans [`frontend/src/assets/styles/tokens.css`](../frontend/src/assets/styles/tokens.css). Si une valeur change, la modifier aux deux endroits.

Le thème se choisit avec l'attribut `data-theme` sur `<html>` : `sombre` (par défaut) ou `clair`.

```css
/* Thème sombre (par défaut) : tuiles gris neutre sur fond presque noir */
:root,
[data-theme="sombre"] {
  --bg: #0A0A0B;  --card: #1A1A1C;  --tile-bg: #1A1A1C;
  --text: #F5F5F7;  --mute: #A1A1A6;  --dim: #8E8E93;
  --stroke: rgb(255 255 255 / .07);  --soft: rgb(255 255 255 / .06);
  --track: rgb(255 255 255 / .1);  --grid: rgb(255 255 255 / .06);
  /* Où va l'argent : les couleurs des données */
  --besoin: #4CA8FF;  --envie: #FFC72E;
  --epargne: #34C77B;  --epargne-ink: #34C77B;  --on-epargne: #0A0A0B;
  /* Un problème, et rien d'autre */
  --alerte: #FF5A5F;  --alerte-ink: #FF6B70;  --on-alerte: #0A0A0B;
  /* L'orange d'Oikos : logo, titres et bouton principal, jamais dans les données */
  --marque: #FF5A1F;  --marque-ink: #FF6B35;  --on-marque: #FFFFFF;
  --line-2: #8E8E93;
  --seg-bg: rgb(255 255 255 / .06);  --knob: #48484C;  --knob-text: #FFFFFF;
  --nav-bg: rgb(26 26 28 / .92);
  color-scheme: dark;
}

/* Thème clair : tuiles blanches sur gris très clair */
[data-theme="clair"] {
  --bg: #DFDFE4;  --card: #FFFFFF;  --tile-bg: #FFFFFF;
  --text: #1A1A1C;  --mute: #47474C;  --dim: #55555A;
  --stroke: rgb(0 0 0 / .14);  --soft: rgb(0 0 0 / .07);
  --track: rgb(0 0 0 / .15);  --grid: rgb(0 0 0 / .13);
  --besoin: #1F78E0;  --envie: #F2AE00;
  --epargne: #12874F;  --epargne-ink: #0A6B3C;  --on-epargne: #FFFFFF;
  --alerte: #C7263A;  --alerte-ink: #C7263A;  --on-alerte: #FFFFFF;
  --marque: #FF5A1F;  --marque-ink: #C2410C;  --on-marque: #FFFFFF;
  --line-2: #6E6E73;
  --seg-bg: rgb(0 0 0 / .09);  --knob: #1A1A1C;  --knob-text: #FFFFFF;
  --nav-bg: rgb(255 255 255 / .92);
  color-scheme: light;
}

/* Valeurs communes */
:root {
  /* Typographie : Inter Tight pour les titres et les grands chiffres, Inter pour le reste */
  --font-title: "Inter Tight", system-ui, sans-serif;
  --font-sans: "Inter", system-ui, sans-serif;
  --font-serif: "Instrument Serif", Georgia, serif;
  --font-num: "Inter", system-ui, sans-serif;

  /* Espacements (base 4 px) */
  --space-1: 4px;   --space-2: 8px;   --space-3: 12px;  --space-4: 16px;
  --space-5: 20px;  --space-6: 24px;  --space-7: 28px;  --space-8: 32px;
  --space-12: 48px; --space-16: 64px;

  /* Rayons : tuile 18, contenu d'une tuile 10 */
  --radius-sm: 4px;  --radius-md: 10px;  --radius-lg: 12px;
  --radius-xl: 18px; --radius-full: 9999px;

  /* Mouvement */
  --ease: cubic-bezier(.2, .8, .2, 1);
  --duration-fast: 200ms;
  --duration-base: 450ms;
  --duration-slow: 600ms;
}
```

Polices à charger (dans `frontend/index.html`) :

```
https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@500..800&family=Inter:opsz,wght@14..32,400..700&display=swap
```
