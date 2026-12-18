'use strict';

// Vérifie que toutes les exigences testées ont bien un test dédié.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const racine = path.join(__dirname, '..');
const tousLesTests = fs.readdirSync(path.join(racine, 'tests'))
  .map((f) => fs.readFileSync(path.join(racine, 'tests', f), 'utf8')).join('\n');

test('couverture : chaque exigence a son test', () => {
  const requis = {
    'orientation unique': /orientation unique/,
    'libellés propres': /libellés de menus propres/,
    'mode d\'emploi': /mode d'emploi intégré/,
    'motifs modernes interdits': /motif moderne interdit/,
    'aucune URL externe': /aucune URL externe/,
    'JSON invalide refusé': /refuse un fichier non JSON/,
    'BOM CSV': /BOM UTF-8/,
    'somme cellules heatmap': /somme des (16 )?cellules/,
    'contraste WCAG AA': /WCAG AA/,
    '16 cases de la matrice': /16 cases/,
  };
  Object.entries(requis).forEach(([nom, motif]) => {
    assert.ok(motif.test(tousLesTests), 'test manquant : ' + nom);
  });
});
