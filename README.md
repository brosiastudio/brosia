# BROSIA — portfolio d'Ambre Grasser

Site en ligne : **https://brosiastudio.github.io/brosia/**

Tout se modifie depuis le site GitHub, sans rien installer. Après chaque modification, le site en ligne se met à jour tout seul en une à deux minutes.

---

## Ajouter ou remplacer une image

Chaque emplacement rose du site attend un fichier avec un nom précis.

1. Sur GitHub, ouvre le dossier du projet, par exemple `assets/img/fine-place-to-die/`. S'il n'existe pas encore, passe à l'étape 2 : il sera créé automatiquement.
2. Clique sur **Add file → Upload files**.
3. Renomme d'abord ton image sur ton ordinateur avec le bon nom (voir le tableau ci-dessous), puis glisse-la.
   Pour créer un dossier qui n'existe pas, clique plutôt sur **Add file → Create new file** et tape `assets/img/fine-place-to-die/` : GitHub crée le dossier.
4. Clique sur **Commit changes**.

Formats acceptés : `.webp`, `.jpg`, `.jpeg`, `.png` ou `.gif`. Exemple : `cover.jpg`, `01.png`.
Si tu remplaces une image qui existe déjà, supprime l'ancienne (ou donne exactement le même nom et la même extension).

Pense à réduire tes images avant de les envoyer (environ 2000 px de large maximum, moins de 1 Mo si possible) pour que le site reste rapide.

| Emplacement | Fichier |
|---|---|
| Vignette sur l'accueil | `assets/img/<projet>/cover` (format portrait 4:5) |
| Grande image en haut d'un projet | `assets/img/<projet>/01` (format paysage 2:1) |
| Images suivantes | `assets/img/<projet>/02`, `03`, `04`… |
| Alex Warren Updates — listening party | `assets/img/alex-warren-updates/party-01` à `party-04` |
| Coffee with… — live | `assets/img/coffee-with/live-01` à `live-03` |
| Hallyu Market — mockup et photo | `assets/img/hallyu-market/09` et `10` |
| Portrait page About | `assets/img/about/portrait` (format 3:4) |
| Playground | `assets/img/playground/01` à `09` |

Les dossiers de projets : `alex-warren-updates`, `noah-kahan`, `hallyu-market`, `coffee-with`, `fine-place-to-die`, `beautiful-things-tour`, `lyric-video`, `cheres-festival`, `le-guide-du-roublard`, `opening-title`.

## Ajouter une vidéo

Dépose un fichier `.mp4` dans `assets/video/` avec ces noms (100 Mo maximum par fichier sur GitHub, vise plutôt moins de 20 Mo) :

- `lyric-video.mp4`, `opening-title.mp4`, `cheres-festival.mp4` (teaser), `le-guide-du-roublard.mp4` (behind the scenes)
- `noah-kahan-scroll.mp4` (enregistrement d'écran du site)
- `alex-warren-updates-reel-trends.mp4`, `alex-warren-updates-reel-fan-interviews.mp4`, `alex-warren-updates-reel-vlogs.mp4`

## Police Thermal VF (Adobe Fonts)

Thermal VF est chargée depuis ton kit Adobe Fonts (`https://use.typekit.net/fga6fda.css`, présent dans chaque page). Elle sert aux mots en italique des titres : « MY *work* », « PLAY*ground* », « ABOUT *me* », le « & » de l'accueil et le bandeau.

**Important :** dans Adobe Fonts → *Web Projects*, ajoute le domaine **`brosiastudio.github.io`** à ton projet web, sinon la police ne s'affiche pas sur le site (Instrument Serif s'affiche à la place).

Pour utiliser la version droite au lieu de l'italique, ouvre `assets/css/style.css` et remplace `--display-style: italic;` par `--display-style: normal;`.

## Ajouter ton CV

Dépose ton PDF dans `assets/cv/` sous le nom **`Ambre-Grasser-CV.pdf`**. Le bouton « Download CV » de la page About pointe déjà dessus.

## Modifier un texte

Ouvre le fichier de la page (par exemple `fine-place-to-die.html`), clique sur l'icône crayon ✏️, modifie le texte entre les balises, puis **Commit changes**. Les textes à compléter sont entre crochets : `[YEAR]`, `[SCHOOL]`, `[Write a one-sentence summary…]`.

- Accueil : `index.html`
- À propos : `about.html`
- Playground : `playground.html`
- Un projet : `<nom-du-projet>.html`

## Couleurs et typos

Tout est en haut de `assets/css/style.css` : rouge `#E62335`, rouge foncé `#B5121F`, rose `#FCEDEE`, Inter pour le texte, Thermal pour les titres.
