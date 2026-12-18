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
