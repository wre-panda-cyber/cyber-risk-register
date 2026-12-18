'use strict';

// Compatibilité Safari 14 (iPad) : aucun motif moderne interdit dans index.html ni js/.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const racine = path.join(__dirname, '..');

function sansCommentaires(code) {
  return code
    .replace(/\/\*[\s\S]*?\*\//g, '')   // blocs
    .replace(/(^|[^:])\/\/[^\n]*/g, '$1'); // lignes (hors http:// dans les chaînes, déjà interdit ailleurs)
}

const INTERDITS = [
  ['?.', /\?\./],
  ['??', /\?\?/],
  ['replaceAll', /replaceAll/],
  ['structuredClone', /structuredClone/],
  ['Object.hasOwn', /Object\.hasOwn/],
  ['.at(', /\.at\(/],
  ['déclaration class (champs inclus)', /^\s*class\s/m],
  ['module ES (import/export)', /^\s*(?:import|export)\s/m],
];

test('compatibilité iPad : aucun motif moderne interdit dans index.html ni js/ (commentaires exclus)', () => {
  const fichiers = ['index.html', ...fs.readdirSync(path.join(racine, 'js')).map((f) => 'js/' + f)];
  fichiers.forEach((f) => {
    const brut = fs.readFileSync(path.join(racine, f), 'utf8');
    const code = sansCommentaires(brut);
    INTERDITS.forEach(([nom, motif]) => {
      assert.ok(!motif.test(code), `${f} contient le motif interdit "${nom}"`);
    });
  });
});

test('compatibilité iPad : plus aucun élément <dialog> (Safari < 15.4)', () => {
  const html = fs.readFileSync(path.join(racine, 'index.html'), 'utf8');
  assert.ok(!/<dialog[\s>]/i.test(html), '<dialog> encore présent');
  assert.ok(!/showModal|::backdrop/.test(html), 'API dialog encore utilisée');
  assert.ok(html.includes('role="dialog"'), 'remplacer par un élément role="dialog"');
});

test('compatibilité iPad : cibles tactiles >= 44 px et mise en page 768 px présentes', () => {
  const html = fs.readFileSync(path.join(racine, 'index.html'), 'utf8');
  assert.ok(/min-height:\s*6[4-9]px/.test(html), 'cellule < 44 px');
  assert.ok(html.includes('@media (max-width: 768px)'));
});

test('messages d\'erreur visibles dans l\'interface (pas seulement console)', () => {
  const html = fs.readFileSync(path.join(racine, 'index.html'), 'utf8');
  assert.ok(html.includes('id="message-erreur"') && html.includes('role="alert"'));
});
