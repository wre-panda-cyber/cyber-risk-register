# STATUS — état des lieux du dépôt `wre-panda-cyber/cyber-risk-register`

Mise à jour : 2026-12-18 (lot 2, tâches 1-9), branche `main`.

## Lot 2 (tâches 1-9) — tous MERGED

| PR | Tâche |
|---|---|
| #23 | 1+2 — orientation unique matrice, générateur unique écran/print/PNG |
| #24 | 3 — libellés de menus propres |
| #25 | 4 — mode d'emploi intégré (8 étapes) |
| #26 | 5 — compat iPad : plus de `<dialog>`, motifs modernes interdits (test), erreurs inline |
| #27 | 6 — écran Diagnostic + RECETTE_IPAD.md complète (cases vides) |
| #28 | 7 — avertissement sauvegarde près des exports |
| #29 | 8 — README/MATRICE (compatibilité, orientation) |
| #30 | 9 — tests de couverture finale |

Aucun test iPad déclaré comme réussi (voir RECETTE_IPAD.md).

## Phases fusionnées dans `main`

| Phase/étape | PR | État |
|---|---|---|
| 1 — Modèle + score/niveau + tests | (contenu via merges d'origine ; PR #1 fermée comme doublon) | dans `main` |
| 2 — CRUD + localStorage | (PR #2 fermée comme doublon) | dans `main` |
| 3 — Filtres + tri | (PR #3 fermée comme doublon) | dans `main` |
| 4 — Heatmap 4×4 | (PR #4 fermée comme doublon) | dans `main` |
| 5 — Export CSV/JSON + README + LICENSE | #5 | MERGED |
| 6 — Corrections/améliorations | #6 | MERGED |
| Étape 1 — STATUS.md initial | #7 | MERGED |
| Étape 3 — tests bornes de seuils | #8 | MERGED |
| Étape 1 (lot 2) — matrice 4×4 explicite + MATRICE.md | #9 | MERGED |
| Étape 2 — tests 16 cases matrice + règles minimales | #10 | MERGED |
| Étape 3 — BOM UTF-8 CSV + tests | #11 | MERGED |
| Étape 4 — test somme heatmap | #12 | MERGED |
| Étape 5 — CI GitHub Actions | #13 | MERGED |

## PR ouvertes

**Aucune.** (PR #1–#4 fermées comme doublons, listées ici avant fermeture, avec commentaire.)

## Commits de `main` présents dans aucune PR

**Aucun** : il n'y a plus de PR ouverte, et chaque phase a été livrée par PR fusionnée
ou intégrée via les merges d'origine documentés ci-dessus.

## Vérifications

- `npm test` sur `main` : 18/18 OK (modèle, matrice 4×4, BOM CSV, heatmap).
- Avertissement « ne constitue pas une analyse de risques formelle » : visible dans `index.html` (bandeau d'en-tête).
- CI : `.github/workflows/tests.yml` exécute `npm test` à chaque PR sur `main`.
