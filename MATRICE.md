# Matrice de niveau 4×4 (probabilité × impact)

> **Orientation de référence (unique)** : **lignes = probabilité** (Rare → Quasi certain, de haut
> en bas), **colonnes = impact** (Négligeable → Critique, de gauche à droite). L'écran, l'impression
> (A4 paysage) et l'export PNG utilisent tous ce même générateur et cette même orientation.

> ## PROPOSITION À VALIDER PAR WRE (textes affichés dans l'interface)
>
> **Légende — phrase d'action par niveau :**
> - faible : « surveiller »
> - moyen : « traiter dans l'année »
> - élevé : « traiter en priorité »
> - critique : « action immédiate »
>
> **Exemples de langage courant pour les échelles :**
> - Probabilité — Rare : « peut arriver une fois tous les 10 ans » ; Possible : « peut arriver dans l'année » ; Probable : « arrivera probablement cette année » ; Quasi certain : « arrivera, c'est quasi sûr ».
> - Impact — Négligeable : « quelques minutes de gêne » ; Limité : « un service ralenti moins d'une journée » ; Important : « un service indisponible 1 à 24 h » ; Critique : « arrêt de l'activité plus de 24 heures ».
>
> **Exemple de l'encadré « Comment lire la matrice » :** « un risque probable et d'impact important se trouve en haut à droite de la zone orange ».

Le niveau d'un risque est lu directement dans la table ci-dessous
(`MATRICE_NIVEAUX[probabilité-1][impact-1]` dans `js/risk-model.js`).
Le **score numérique affiché reste le produit probabilité × impact** (1 à 16) ;
il n'est plus utilisé pour déterminer le niveau.

| Probabilité \ Impact | 1 — Négligeable | 2 — Limité | 3 — Important | 4 — Critique |
|---|---|---|---|---|
| **1 — Rare** | faible | faible | moyen | **élevé** |
| **2 — Possible** | faible | moyen | moyen | **élevé** |
| **3 — Probable** | moyen | moyen | élevé | **critique** |
| **4 — Quasi certain** | élevé | élevé | critique | **critique** |

## Règles minimales respectées

- Tout risque d'**impact « critique » (4) est au moins « élevé »** : colonne 4 = élevé, élevé, critique, critique.
- Un risque de niveau **« critique » exige une probabilité d'au moins « probable » (3)** : la ligne « critique » n'apparaît qu'à partir de la probabilité 3.

## Justification case par case

**Ligne 1 — Rare (p=1)** : un événement rare ne peut produire un niveau grave que si l'impact est fort.
- (1,1) faible : rare × négligeable, aucun enjeu.
- (1,2) faible : rare × limité, surveillé sans action urgente.
- (1,3) moyen : rare mais impact important, plan de contingence léger.
- (1,4) élevé : rare mais impact critique, on ne descend pas sous « élevé » (règle minimale).

**Ligne 2 — Possible (p=2)** :
- (2,1) faible : possible mais négligeable.
- (2,2) moyen : possible × limité, traitement prévu.
- (2,3) moyen : possible × important, à traiter dans le plan d'action.
- (2,4) élevé : possible × critique, règle minimale (impact critique ≥ élevé).

**Ligne 3 — Probable (p=3)** :
- (3,1) moyen : probable mais négligeable, on accepte en surveillant.
- (3,2) moyen : probable × limité, réduction recommandée.
- (3,3) élevé : probable × important, traitement prioritaire.
- (3,4) critique : probable × critique, niveau maximal autorisé à p=3 (règle minimale).

**Ligne 4 — Quasi certain (p=4)** : l'événement surviendra quasiment sûrement.
- (4,1) élevé : quasi certain × négligeable. **Décision documentée (option retenue : conserver « élevé »)** : un événement quasi certain mérite un traitement systématique même si son impact individuel est mineur (ex. une mauvaise pratique présente sur tous les postes). Option écartée : passer à « moyen », qui banaliserait un risque pourtant inéluctable. C'est un **choix de l'outil**, à affiner avec les utilisateurs.
- (4,2) élevé : quasi certain × limité, traitement systématique.
- (4,3) critique : quasi certain × important.
- (4,4) critique : quasi certain × critique, scénario maximal.
