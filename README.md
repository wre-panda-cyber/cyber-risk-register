# Registre des risques cyber

Application web **100 % statique** (HTML, CSS et JavaScript vanille — aucun framework, aucun build,
aucun serveur, aucune dépendance externe) permettant de tenir un registre de risques cyber :
création, modification, suppression, évaluation probabilité × impact, matrice (heatmap) 4×4,
filtres, tri, et export CSV / JSON.

> ⚠️ **Avertissement** : cet outil est un simple support de suivi. Il ne constitue **pas** une
> analyse de risques formelle (au sens EBIOS Risk Manager, ISO/IEC 27005 ou équivalent).
> Les concepts de matrice probabilité × impact s'en inspirent, mais toute décision de sécurité
> doit s'appuyer sur une méthode reconnue et documentée.

Toutes les données sont stockées dans le `localStorage` du navigateur : **rien n'est envoyé à un
serveur**. Compatible Safari iPad et Chrome / Safari sur Mac.

## Utilisation

Ouvrir `index.html` dans un navigateur (double-clic suffit, aucun serveur requis), ou l'héberger
en statique (voir ci-dessous).

- **Ajouter** un risque : remplir le formulaire, cliquer sur « Enregistrer ».
- **Modifier** : bouton « Modifier » sur une ligne (le formulaire se pré-remplit ; « Annuler la
  modification » restaure un formulaire vierge).
- **Supprimer** : bouton « Supprimer », avec boîte de confirmation.
- **Filtrer** : par niveau, statut, traitement, par recherche textuelle (intitulé, description,
  actif, menace, vulnérabilité, responsable), ou en cliquant sur une case de la matrice.
  Les filtres se combinent (ET logique). « Réinitialiser » efface tout.
- **Trier** : par date, intitulé, score, niveau ou échéance (les risques sans échéance restent
  toujours en dernier).
- **Exporter** : CSV (point-virgule, UTF-8 avec BOM pour Excel) ou JSON — de l'ensemble du
  registre, ou uniquement de la vue filtrée (case à cocher).
- **Importer** : un fichier JSON précédemment exporté (fusion par identifiant, les doublons
  d'identifiant remplacent l'ancien risque). Un avertissement est affiché si l'intitulé existe déjà.

## Modèle de données (un risque)

| Champ | Description |
|---|---|
| `id` | Identifiant unique (UUID généré automatiquement) |
| `intitule` | Titre du risque (obligatoire) |
| `description` | Description / scénario |
| `actif` | Actif concerné |
| `menace` | Menace identifiée |
| `vulnerabilite` | Vulnérabilité exploitable |
| `probabilite` | Entier 1–4 (voir libellés ci-dessous) |
| `probabiliteLibelle` | Libellé dérivé |
| `impact` | Entier 1–4 |
| `impactLibelle` | Libellé dérivé |
| `score` | `probabilite × impact` (1 à 16), calculé |
| `niveau` | Niveau calculé à partir du score (voir seuils) |
| `traitement` | `accepter`, `réduire`, `transférer` ou `éviter` |
| `responsable` | Personne en charge du traitement |
| `echeance` | Date d'échéance (AAAA-MM-JJ) |
| `statut` | `ouvert`, `en cours` ou `clos` |
| `dateCreation` / `dateModification` | Horodatages ISO 8601 |

Échelles :

- **Probabilité** : 1 = Rare, 2 = Possible, 3 = Probable, 4 = Quasi certain
- **Impact** : 1 = Négligeable, 2 = Limité, 3 = Important, 4 = Critique

## Matrice de niveau 4×4 (probabilité × impact)

> **La matrice ci-dessous est un choix de cet outil, ce n'est pas une norme.** Elle s'inspire
> des concepts de matrice probabilité × impact d'**EBIOS Risk Manager** et de la norme
> **ISO/IEC 27005**, sans en reprendre les seuils officiels. Voir [MATRICE.md](MATRICE.md)
> pour la justification de chaque case.

Le niveau est lu dans une **table explicite** (voir [MATRICE.md](MATRICE.md) pour la justification
de chaque case). Le score numérique affiché reste le produit probabilité × impact (1 à 16) mais ne
détermine plus le niveau.

| Probabilité \ Impact | 1 Négligeable | 2 Limité | 3 Important | 4 Critique |
|---|---|---|---|---|
| 1 Rare | faible | faible | moyen | élevé |
| 2 Possible | faible | moyen | moyen | élevé |
| 3 Probable | moyen | moyen | élevé | critique |
| 4 Quasi certain | élevé | élevé | critique | critique |

Règles minimales : impact « critique » ⇒ niveau au moins « élevé » ; niveau « critique » ⇒
probabilité au moins « probable » (3).

## Tests

Les tests unitaires (Node.js intégré, aucune installation) couvrent le calcul du score, les
bornes de chaque seuil de niveau et la validation du modèle de données :

```bash
npm test        # ou directement : node --test
```

## Hébergement sur GitHub Pages

1. Créer un dépôt (ex. `cyber-risk-register`), y pousser ce contenu sur la branche par défaut.
2. Dans le dépôt : **Settings → Pages → Source** : choisir « Deploy from a branch », branche
   `main`, dossier `/ (root)`, puis **Save**.
3. L'application est publiée à l'adresse `https://<utilisateur>.github.io/cyber-risk-register/`.

Aucun backend n'étant nécessaire, GitHub Pages sert simplement les fichiers statiques.

## Limites connues

- Les données vivent dans le `localStorage` du navigateur : vider les données du site ou changer
  de navigateur/appareil ne transfère pas le registre (utiliser l'export JSON pour migrer, puis
  l'import). En cas de quota dépassé, un message invite à exporter.
- Aucune authentification : ne pas y stocker de données sensibles partagées.
- La vérification sur Safari iPad / Chrome / Safari Mac a été faite par revue de code et tests
  automatisés de la logique ; aucun test manuel sur matériel Apple n'a été réalisé dans
  l'environnement de développement.

## Licence

[MIT](LICENSE)
