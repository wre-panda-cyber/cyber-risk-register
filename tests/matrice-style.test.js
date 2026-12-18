'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const RiskModel = require('../js/risk-model.js');

// Contraste WCAG : ratio entre deux couleurs hex
function contraste(hex1, hex2) {
  function luminance(hex) {
    const c = hex.replace('#', '').match(/../g).map((h) => parseInt(h, 16) / 255)
      .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  const l1 = luminance(hex1);
  const l2 = luminance(hex2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

test('chaque niveau a un libellé, une couleur de fond, une couleur de texte et un motif', () => {
  RiskModel.NIVEAUX.forEach((niveau) => {
    const style = RiskModel.NIVEAUX_STYLE[niveau];
    assert.ok(style, 'style manquant pour ' + niveau);
    assert.ok(style.libelle.length > 0, 'libellé manquant pour ' + niveau);
    assert.ok(/^#[0-9a-fA-F]{6}$/.test(style.couleurFond), 'couleurFond invalide pour ' + niveau);
    assert.ok(/^#[0-9a-fA-F]{6}$/.test(style.couleurTexte), 'couleurTexte invalide pour ' + niveau);
    assert.ok('motif' in style, 'motif manquant pour ' + niveau);
  });
});

test('les motifs sont distincts d\'un niveau à l\'autre (lisible en noir et blanc)', () => {
  const motifs = RiskModel.NIVEAUX.map((n) => RiskModel.NIVEAUX_STYLE[n].motif);
  assert.equal(new Set(motifs).size, 4, 'motifs non distincts : ' + motifs.join('|'));
  assert.equal(RiskModel.NIVEAUX_STYLE.faible.motif, '', 'faible = aucun symbole');
  assert.equal(RiskModel.NIVEAUX_STYLE.moyen.motif, '▮');
  assert.equal(RiskModel.NIVEAUX_STYLE['élevé'].motif, '▮▮');
  assert.equal(RiskModel.NIVEAUX_STYLE.critique.motif, '✕');
});

test('contraste WCAG AA (>= 4,5:1) pour chaque couple texte/fond', () => {
  RiskModel.NIVEAUX.forEach((niveau) => {
    const style = RiskModel.NIVEAUX_STYLE[niveau];
    const ratio = contraste(style.couleurTexte, style.couleurFond);
    assert.ok(ratio >= 4.5, `contraste ${niveau} = ${ratio.toFixed(2)} < 4,5`);
  });
});

test('les 16 cases de la matrice ont un niveau avec libellé et style', () => {
  for (let p = 1; p <= 4; p += 1) {
    for (let i = 1; i <= 4; i += 1) {
      const niveau = RiskModel.calculerNiveau(p, i);
      const style = RiskModel.NIVEAUX_STYLE[niveau];
      assert.ok(style && style.libelle, `case (${p},${i}) sans style`);
    }
  }
});

test('chaque risque normalisé a un identifiant court (6 caractères)', () => {
  const r = RiskModel.creerRisque({ intitule: 'Test', probabilite: 1, impact: 1, traitement: 'accepter', statut: 'ouvert' });
  assert.equal(r.idCourt.length, 6);
  assert.ok(r.id.startsWith(r.idCourt));
});

test('compterParCellule : somme des cases = nombre de risques', () => {
  const risques = [];
  for (let p = 1; p <= 4; p += 1) for (let i = 1; i <= 4; i += 1) risques.push({ probabilite: p, impact: i });
  risques.push({ probabilite: 4, impact: 4 });
  const comptes = RiskModel.compterParCellule(risques);
  assert.equal(comptes.flat().reduce((a, b) => a + b, 0), risques.length);
  assert.equal(comptes[3][3], 2);
});
