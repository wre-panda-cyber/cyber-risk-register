# Recette iPad / hors ligne — À EXÉCUTER MANUELLEMENT

> Aucun test iPad n'a été réalisé dans l'environnement de développement.
> Cette recette doit être exécutée sur un iPad réel (Safari), résultats à consigner à la main.
> Ne rien cocher ici : remplir la colonne « Résultat » pendant la recette.

Appareil : ____________________  iPadOS : __________  Navigateur : Safari ______  Date : __________

| # | Étape | Résultat (à remplir) |
|---|---|---|
| 1 | Copier le dossier du dépôt sur l'iPad (app Fichiers / AirDrop). Ouvrir `index.html` par double-appui. L'interface s'affiche sans erreur. | ☐ OK ☐ KO — |
| 2 | Activer le **mode avion**. Recharger la page : tout fonctionne encore (aucune ressource externe). | ☐ OK ☐ KO — |
| 3 | Ajouter **3 risques** (ex. fictifs : « Phishing ciblé » p=3/i=4 ; « Mot de passe faible » p=4/i=2 ; « Spam » p=1/i=1). Vérifier que la matrice affiche 1 risque dans chacune des 3 cases concernées. | ☐ OK ☐ KO — |
| 4 | Cliquer sur la case « probable × critique » : la liste ne montre que « Phishing ciblé » (id court visible dans la case). Re-cliquer pour annuler. | ☐ OK ☐ KO — |
| 5 | Cliquer sur **« Exporter la matrice en PNG »** : un fichier PNG est téléchargé et lisible. | ☐ OK ☐ KO — |
| 6 | Cliquer sur **« Imprimer (A4 paysage) »** : l'aperçu montre matrice + légende + risques élevés/critiques, sans boutons ni formulaire. | ☐ OK ☐ KO — |
| 7 | Recharger la page : les 3 risques sont toujours là (persistance localStorage). | ☐ OK ☐ KO — |
| 8 | **Exporter en JSON**, supprimer un risque, puis **importer le JSON** : le risque supprimé réapparaît. Essayer d'importer un fichier invalide (ex. un .txt) : message d'erreur clair, aucun crash. | ☐ OK ☐ KO — |
| 9 | Vérifier la lisibilité à **768 px de large** (grille 4×4 lisible, cibles tactiles faciles à toucher). | ☐ OK ☐ KO — |
| 10 | Vider les données du site (Réglages Safari) : confirmer que l'avertissement prévient que les données partent avec. | ☐ OK ☐ KO — |

## Bilan de la recette

- Testeur : ____________________  Signature : ____________________
- Anomalies constatées : ______________________________________________
