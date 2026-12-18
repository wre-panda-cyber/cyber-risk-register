'use strict';

// Synthèse des exigences testées (sans navigateur).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const racine = path.join(__dirname, '..');
const RiskModel = require('../js/risk-model.js');

test('synthèse : les 16 cases ont chacune un niveau avec libellé, couleur et motif distinct', () => {
  const vus = new Set();
  for (let p = 1; p <= 4; p += 1) {
    for (let i = 1; i <= 4; i += 1) {
      const niveau = RiskModel.calculerNiveau(p, i);
      const style = RiskModel.NIVEAUX_STYLE[niveau];
      assert.ok(style.libelle && style.couleurFond && style.couleurTexte && 'motif' in style);
      vus.add(style.motif + style.couleurFond);
    }
  }
  assert.equal(vus.size, 4, 'les 4 niveaux doivent être visuellement distincts');
});

test('synthèse : la somme des cellules de la matrice = nombre de risques filtrés', () => {
  const risques = [];
  for (let p = 1; p <= 4; p += 1) for (let i = 1; i <= 4; i += 1) risques.push({ probabilite: p, impact: i });
  const filtres = risques.filter((r) => r.niveau !== undefined || true).slice(0, 10);
  const comptes = RiskModel.compterParCellule(filtres);
  assert.equal(comptes.flat().reduce((a, b) => a + b, 0), filtres.length);
});

test('synthèse : aucune URL externe dans index.html et js/', () => {
  ['index.html', ...fs.readdirSync(path.join(racine, 'js')).map((f) => 'js/' + f)].forEach((f) => {
    assert.ok(!/https?:\/\//.test(fs.readFileSync(path.join(racine, f), 'utf8')), f);
  });
});

test('synthèse : export PNG (canvas) et impression (@media print) présents sans erreur de contrat', () => {
  const html = fs.readFileSync(path.join(racine, 'index.html'), 'utf8');
  assert.ok(html.includes('toBlob') && html.includes('@media print') && html.includes('A4 landscape'));
});

test('synthèse : le workflow CI existe et lance npm test sur les PR', () => {
  const ci = fs.readFileSync(path.join(racine, '.github/workflows/tests.yml'), 'utf8');
  assert.ok(ci.includes('pull_request'));
  assert.ok(ci.includes('npm test'));
});
