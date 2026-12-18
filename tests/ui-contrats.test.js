'use strict';

// Tests "contrat" sans navigateur : on lit les fichiers sources du dépôt.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const racine = path.join(__dirname, '..');
const indexHtml = fs.readFileSync(path.join(racine, 'index.html'), 'utf8');

test('aucune URL externe (http/https) dans index.html ni dans js/', () => {
  const fichiers = ['index.html', ...fs.readdirSync(path.join(racine, 'js')).map((f) => 'js/' + f)];
  fichiers.forEach((f) => {
    const contenu = fs.readFileSync(path.join(racine, f), 'utf8');
    assert.ok(!/https?:\/\//.test(contenu), `URL externe trouvée dans ${f}`);
  });
});

test('l\'avertissement "analyse de risques formelle" est présent dans l\'interface', () => {
  assert.ok(indexHtml.includes('ne constitue'));
  assert.ok(indexHtml.includes('analyse de risques formelle'));
});

test('export PNG local via canvas (sans bibliothèque externe)', () => {
  assert.ok(indexHtml.includes("getElementById('btn-export-png')"));
  assert.ok(indexHtml.includes('createElement(\'canvas\')'));
  assert.ok(indexHtml.includes('toBlob'));
});

test('feuille d\'impression : @media print et @page A4 paysage présents', () => {
  assert.ok(indexHtml.includes('@media print'));
  assert.ok(indexHtml.includes('A4 landscape'));
  assert.ok(indexHtml.includes('zone-impression'));
});

test('légende et encadré "Comment lire la matrice" présents', () => {
  assert.ok(indexHtml.includes('id="legende"'));
  assert.ok(indexHtml.includes('Comment lire la matrice'));
});

test('hors ligne : aucune police/CDN externe, cibles tactiles >= 44 px, grille lisible à 768 px', () => {
  assert.ok(!/fonts\.googleapis|cdn\.|unpkg|jsdelivr/.test(indexHtml), 'ressource externe détectée');
  assert.ok(/min-width:\s*9[6-9]px|min-width:\s*[1-9][0-9]{2,}px/.test(indexHtml) || /min-height:\s*6[4-9]px/.test(indexHtml), 'cible tactile < 44 px ?');
  assert.ok(indexHtml.includes('min-height: 64px'), 'cellule < 44 px de haut');
  assert.ok(indexHtml.includes('@media (max-width: 768px)'), 'pas de mise en page 768 px');
});

test('mode d\'emploi intégré : section repliable présente, chaque échelle listée', () => {
  const m = indexHtml.match(/<details id="mode-emploi">([\s\S]*?)<\/details>/);
  assert.ok(m, 'section mode d\'emploi absente');
  const texte = m[1];
  ['Rare', 'Possible', 'Probable', 'Quasi certain', 'Négligeable', 'Limité', 'Important', 'Critique'].forEach((e) => {
    assert.ok(texte.includes(e), 'échelle manquante dans le mode d\'emploi : ' + e);
  });
  assert.ok((texte.match(/<li>/g) || []).length >= 8, 'moins de 8 étapes');
});

test('libellés de menus propres : aucun "Libellé (valeur)" technique dans les options', () => {
  assert.ok(!/opt\.libelle \+ ' \('/.test(indexHtml), 'un menu affiche encore la valeur entre parenthèses');
  const js = fs.readdirSync(path.join(racine, 'js')).map((f) => fs.readFileSync(path.join(racine, 'js', f), 'utf8')).join('\n');
  assert.ok(!/libelle \+ ' \('/.test(js), 'js/ affiche encore la valeur entre parenthèses');
});

test('orientation unique de la matrice : lignes = probabilité, colonnes = impact, un seul générateur', () => {
  assert.ok(!/Impact \(ligne\)/.test(indexHtml), '"Impact (ligne)" subsiste');
  assert.ok(!/Probabilité \(colonne\)/.test(indexHtml), '"Probabilité (colonne)" subsiste');
  assert.ok(indexHtml.includes("lignes: 'Probabilité', colonnes: 'Impact'"), 'constante d\'orientation absente');
  const generateur = (indexHtml.match(/genererHeatmapHtml\(/g) || []).length;
  assert.ok(generateur >= 3, 'genererHeatmapHtml doit être utilisé (définition + écran + impression)');
  assert.ok(indexHtml.includes('afficherHeatmap') && indexHtml.includes('renderImpression'));
});

test('RECETTE_IPAD.md existe avec des cases résultat vides (rien de pré-coché)', () => {
  const recette = fs.readFileSync(path.join(racine, 'RECETTE_IPAD.md'), 'utf8');
  assert.ok(recette.includes('☐ OK ☐ KO'), 'cases à cocher manquantes');
  assert.ok(!/\[x\]|☑/.test(recette), 'case pré-cochée : la recette ne doit rien déclarer comme fait');
  assert.ok(recette.includes('mode avion') && recette.includes('iCloud'), 'procédure iCloud/mode avion manquante');
});

test('écran Diagnostic présent avec bouton copier', () => {
  assert.ok(indexHtml.includes('id="section-diagnostic"'));
  assert.ok(indexHtml.includes('id="btn-copier-diagnostic"'));
  assert.ok(indexHtml.includes('navigator.userAgent'));
});

test('avertissement de sauvegarde visible près des boutons d\'export', () => {
  const i = indexHtml.indexOf('btn-export-csv');
  const j = indexHtml.indexOf('Les données sont dans ce navigateur uniquement');
  assert.ok(j > i && j - i < 1200, 'avertissement de sauvegarde absent près des exports');
});
