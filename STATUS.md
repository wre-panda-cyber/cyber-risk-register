# STATUS — état des lieux du dépôt `wre-panda-cyber/cyber-risk-register`

Date de l'état des lieux : 2026-12-18. Branche de référence : `main` (tip `d0bcc0a`).

## 1. Phases réellement dans `main`

| Phase | Contenu | Commit(s) dans `main` |
|---|---|---|
| Initial | `.gitignore` + README distant | `6a20cca`, `0bdbf67`, merge `d0bcc0a` |
| 1 | Modèle de données + calcul score/niveau + tests | `432f57a`, merge `b82a959`, fix `9ebbf37` |
| 2 | CRUD + confirmation + localStorage | `19052ae`, merge `2afeb8c` |
| 3 | Filtres combinables + tri | `44f9038`, merge `d994f6e` |
| 4 | Heatmap 4×4 cliquable | `53c643c`, merge `1dd8a4b` |
| 5 | Export CSV/JSON + README + LICENSE | `8377212`, merge `8f2652e` |
| 6 | Corrections/améliorations (passe de revue) | **NON** — uniquement en PR #6 |

## 2. PR ouvertes (6 au moment de l'état des lieux)

| PR | Branche head | Contenu | Tests sur la tête de PR |
|---|---|---|---|
| #1 | `vibe/phase1-model-tests-pr-ee72b8` | phase 1 (contenu déjà dans `main`) | ❌ (vieux script `node --test tests/`) |
| #2 | `vibe/phase2-crud-stockage-pr-ee72b8` | phase 2 (contenu déjà dans `main`) | ❌ (idem) |
| #3 | `vibe/phase3-filtres-tri-pr-ee72b8` | phase 3 | ✅ 11/11 |
| #4 | `vibe/phase4-heatmap-pr-ee72b8` | phase 4 | ✅ 11/11 |
| #5 | `vibe/phase5-export-docs-pr-ee72b8` | phase 5 | ✅ 11/11 |
| #6 | `vibe/phase6-ameliorations-ee72b8` | phase 6 (nouveau contenu) | ✅ 11/11 |

## 3. Commits de `main` présents dans aucune PR

**Aucun.** `git log main --not <têtes des 6 PR>` est vide : la PR #6 étant basée sur le tip
de `main` (`d0bcc0a`), tous les commits de `main` y sont atteignables.

## 4. Avertissement requis

L'avertissement « ne constitue pas une analyse de risques formelle » est présent et visible dans
`index.html` (bandeau d'avertissement en haut de page, classe `.avertissement`).

## 5. Actions prévues (étape 2)

- Fusionner les PR dont la tête passe les tests : #3, #4, #5, #6 (puis les nouvelles PR d'étapes).
- Fermer comme doublons (contenu déjà intégré dans `main`, historique conservé) : #1, #2.
- Aucun push direct sur `main`, aucune suppression de branche ou de fichier.
