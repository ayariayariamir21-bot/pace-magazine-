# PACE MAGAZINE — Guide d'administration (`/admin`)

Votre tableau de bord d'administration **Sveltia CMS** est disponible sur :

`https://pace-magazine2.ayariayariamir21.workers.dev/admin/`

> **Sécurité :** Aucun mot de passe n'est stocké dans le site. Seul votre compte GitHub autorisé sur le dépôt **`ayariayariamir21-bot/pace-magazine-`** peut se connecter et enregistrer des modifications.

---

## 1. Première connexion (avec token GitHub — le plus simple)
1. Sur GitHub : **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Choisissez :
   - **Repository access** : `Only select repositories` → **`pace-magazine-`**
   - **Permissions → Repository permissions → Contents** : **`Read and write`**
3. Copiez le token généré (ne le partagez jamais et ne l'envoyez dans aucun fichier).
4. Ouvrez `/admin/` sur votre site → cliquez sur **Sign In with Token** → collez votre token.

---

## 2. Ajouter ou modifier un article
1. Ouvrez **Articles publiés (verified)**.
2. Cliquez sur **Ajouter un élément** (ou sélectionnez un article existant).
3. Remplissez le titre (`en` / `fr`), le résumé court, la catégorie, la source, l'auteur et la date (`YYYY-MM-DD`).
4. Cliquez sur **Publier / Enregistrer** :
   - Sveltia crée automatiquement un commit dans `src/data/publishedArticles.json`.
   - Cloudflare détecte le commit, lance `npm run build` (qui exécute automatiquement `npm run editorial:sync` → `public/data/publishedArticles.json` + pré-rendu SSG), et met le site en ligne en ~1 minute.

---

## 3. Consulter la file d'attente RSS
- Ouvrez **File d'attente RSS (pending_review)** pour lire les articles collectés par le pipeline automatique et vérifier leurs sources/résumés.
- Pour approuver proprement un article en ligne de commande (le déplacer vers `publishedArticles.json` et le retirer de la file d'attente), utilisez toujours :
  ```bash
  npm run editorial:approve -- <article-id>
  ```
