# Recette iPad — À EXÉCUTER MANUELLEMENT (aucun résultat pré-rempli)

> Aucun test iPad n'a été réalisé dans l'environnement de développement.
> Exécuter cette procédure sur un iPad réel et consigner chaque résultat à la main.

Appareil : ____________________  iPadOS : __________  Safari : __________  Date : __________  Testeur : __________

## A. Installation

| # | Étape | Résultat (vide) |
|---|---|---|
| A1 | Copier le dossier complet du dépôt dans **iCloud Drive/Outils/cyber-risk-register/**. | ☐ OK ☐ KO — |
| A2 | Ouvrir **Fichiers > iCloud Drive > Outils > cyber-risk-register > index.html** ; attendre que l'icône nuage disparaisse (fichier téléchargé localement). | ☐ OK ☐ KO — |
| A3 | Appui long sur `index.html` > **Partager** > noter l'option exacte qui fonctionne (ex. « Ouvrir dans Safari ») selon l'iPadOS. | ☐ OK ☐ KO — option : __________ |
| A4 | La page s'affiche sans erreur visible ; le bandeau d'avertissement et le mode d'emploi sont présents. | ☐ OK ☐ KO — |

## B. Fonctionnement hors ligne (mode avion)

| # | Étape | Résultat (vide) |
|---|---|---|
| B1 | Activer le **mode avion**. Recharger la page : tout fonctionne encore. | ☐ OK ☐ KO — |
| B2 | Ajouter **3 risques fictifs** (ex. « Phishing ciblé » p=Probable/i=Critique ; « Mot de passe faible » p=Quasi certain/i=Limité ; « Spam » p=Rare/i=Négligeable). | ☐ OK ☐ KO — |
| B3 | La matrice affiche 1 risque dans chacune des 3 cases ; les id courts sont visibles dans les cases. | ☐ OK ☐ KO — |
| B4 | Cliquer sur la case « Probable × Critique » : la liste ne montre que « Phishing ciblé ». Re-cliquer pour annuler. | ☐ OK ☐ KO — |
| B5 | **Exporter la matrice en PNG** : fichier téléchargé et lisible. | ☐ OK ☐ KO — |
| B6 | **Imprimer / PDF** : l'aperçu A4 paysage montre matrice + légende + risques élevés/critiques, sans boutons. | ☐ OK ☐ KO — |
| B7 | Fermer Safari, rouvrir `index.html` : les 3 risques sont toujours là. | ☐ OK ☐ KO — |
| B8 | **Exporter en JSON**, supprimer un risque, **réimporter** le JSON : le risque réapparaît. Importer un fichier invalide (.txt) : message d'erreur clair dans l'interface. | ☐ OK ☐ KO — |
| B9 | Grille lisible à **768 px** de large ; cases faciles à toucher (≥ 44 px). | ☐ OK ☐ KO — |

## C. Diagnostic

| # | Étape | Résultat (vide) |
|---|---|---|
| C1 | Ouvrir la section **Diagnostic**, copier le texte (bouton « Copier le diagnostic »). | ☐ OK ☐ KO — |
| C2 | Depuis un Mac : Safari > Développement > [iPad] > `index.html` ; noter les erreurs de console. | Erreurs : __________ |

## Bilan

Anomalies constatées : ______________________________________________

Signature : ____________________
