'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const RiskModel = require('../js/risk-model.js');

test('calculerScore : produit probabilité × impact sur toute la plage 1-4 × 1-4', () => {
  assert.equal(RiskModel.calculerScore(1, 1), 1);
  assert.equal(RiskModel.calculerScore(4, 4), 16);
  assert.equal(RiskModel.calculerScore(2, 3), 6);
  assert.equal(RiskModel.calculerScore(3, 2), 6);
  assert.equal(RiskModel.calculerScore(4, 1), 4);
  assert.equal(RiskModel.calculerScore(1, 4), 4);
});

test('calculerScore : rejette les valeurs hors de 1..4', () => {
  assert.throws(() => RiskModel.calculerScore(0, 2), RangeError);
  assert.throws(() => RiskModel.calculerScore(5, 2), RangeError);
  assert.throws(() => RiskModel.calculerScore(2, 0), RangeError);
  assert.throws(() => RiskModel.calculerScore(2, 5), RangeError);
  assert.throws(() => RiskModel.calculerScore(2.5, 2), RangeError);
  assert.throws(() => RiskModel.calculerScore('2', 2), RangeError);
  assert.throws(() => RiskModel.calculerScore(NaN, 2), RangeError);
});

test('calculerNiveau : lecture directe dans la table 4×4 (probabilité, impact)', () => {
  assert.equal(RiskModel.calculerNiveau(1, 1), 'faible');
  assert.equal(RiskModel.calculerNiveau(4, 4), 'critique');
  assert.equal(RiskModel.calculerNiveau(3, 4), 'critique'); // impact critique, proba probable
  assert.equal(RiskModel.calculerNiveau(1, 4), 'élevé'); // impact critique même rare
  assert.equal(RiskModel.calculerNiveau(2, 2), 'moyen');
});

test('calculerNiveau : rejette les coordonnées hors de 1..4', () => {
  assert.throws(() => RiskModel.calculerNiveau(0, 2), RangeError);
  assert.throws(() => RiskModel.calculerNiveau(5, 2), RangeError);
  assert.throws(() => RiskModel.calculerNiveau(2, 0), RangeError);
  assert.throws(() => RiskModel.calculerNiveau(2, 5), RangeError);
  assert.throws(() => RiskModel.calculerNiveau(2), RangeError);
});

test('matrice 4×4 : un test par case (16 cases)', () => {
  const attendu = [
    ['faible', 'faible', 'moyen', 'élevé'],
    ['faible', 'moyen', 'moyen', 'élevé'],
    ['moyen', 'moyen', 'élevé', 'critique'],
    ['élevé', 'élevé', 'critique', 'critique'],
  ];
  for (let p = 1; p <= 4; p += 1) {
    for (let i = 1; i <= 4; i += 1) {
      assert.equal(
        RiskModel.calculerNiveau(p, i),
        attendu[p - 1][i - 1],
        `case (probabilité=${p}, impact=${i})`,
      );
    }
  }
});

test('règle minimale : un impact « critique » (4) ne peut jamais donner « faible »', () => {
  for (let p = 1; p <= 4; p += 1) {
    const niveau = RiskModel.calculerNiveau(p, 4);
    assert.notEqual(niveau, 'faible', `impact 4, proba ${p}`);
    assert.ok(['moyen', 'élevé', 'critique'].includes(niveau));
  }
});

test('règle minimale : « critique » exige une probabilité d\'au moins « probable » (3)', () => {
  for (let p = 1; p <= 4; p += 1) {
    for (let i = 1; i <= 4; i += 1) {
      if (RiskModel.calculerNiveau(p, i) === 'critique') {
        assert.ok(p >= 3, `case (${p},${i}) critique avec proba < 3`);
      }
    }
  }
});

test('compterParCellule : la somme des 16 cellules égale le nombre de risques filtrés', () => {
  const risques = [];
  for (let p = 1; p <= 4; p += 1) {
    for (let i = 1; i <= 4; i += 1) {
      risques.push({ probabilite: p, impact: i });
    }
  }
  risques.push({ probabilite: 2, impact: 2 });
  const comptes = RiskModel.compterParCellule(risques);
  const somme = comptes.flat().reduce((a, b) => a + b, 0);
  assert.equal(somme, risques.length);
  assert.equal(comptes[1][1], 2); // cellule (p=2, i=2)
  // sous-ensemble filtré : la somme suit la liste filtrée
  const filtres = risques.filter((r) => r.impact === 4);
  const comptesFiltres = RiskModel.compterParCellule(filtres);
  assert.equal(comptesFiltres.flat().reduce((a, b) => a + b, 0), filtres.length);
  assert.equal(comptesFiltres[0][3], 1);
  assert.equal(comptesFiltres[3][3], 1);
});

test('la table MATRICE_NIVEAUX est bien 4×4 et ne contient que des niveaux valides', () => {
  assert.equal(RiskModel.MATRICE_NIVEAUX.length, 4);
  RiskModel.MATRICE_NIVEAUX.forEach((ligne) => {
    assert.equal(ligne.length, 4);
    ligne.forEach((niveau) => assert.ok(RiskModel.NIVEAUX.includes(niveau), niveau));
  });
});

test('libellés des échelles de probabilité et d\'impact', () => {
  assert.equal(RiskModel.libelleProbabilite(1), 'Rare');
  assert.equal(RiskModel.libelleProbabilite(2), 'Possible');
  assert.equal(RiskModel.libelleProbabilite(3), 'Probable');
  assert.equal(RiskModel.libelleProbabilite(4), 'Quasi certain');
  assert.equal(RiskModel.libelleImpact(1), 'Négligeable');
  assert.equal(RiskModel.libelleImpact(2), 'Limité');
  assert.equal(RiskModel.libelleImpact(3), 'Important');
  assert.equal(RiskModel.libelleImpact(4), 'Critique');
  assert.equal(RiskModel.libelleProbabilite(9), '');
  assert.equal(RiskModel.libelleImpact(0), '');
});

test('normaliserRisque : produit un objet complet avec score et niveau calculés', () => {
  const r = RiskModel.normaliserRisque({
    intitule: '  Fuite de données clients  ',
    description: 'Exfiltration via phishing',
    actif: 'CRM',
    menace: 'Phishing ciblé',
    vulnerabilite: 'MFA absent',
    probabilite: 3,
    impact: 4,
    traitement: 'Réduire',
    responsable: 'RSSI',
    echeance: '2026-06-30',
    statut: 'En cours',
  });
  assert.equal(r.intitule, 'Fuite de données clients');
  assert.equal(r.probabilite, 3);
  assert.equal(r.probabiliteLibelle, 'Probable');
  assert.equal(r.impact, 4);
  assert.equal(r.impactLibelle, 'Critique');
  assert.equal(r.score, 12);
  assert.equal(r.niveau, 'critique'); // matrice (3, 4)
  assert.equal(r.traitement, 'réduire');
  assert.equal(r.statut, 'en cours');
  assert.ok(r.id.length > 0);
  assert.ok(r.dateCreation.length > 0);
  assert.ok(r.dateModification.length > 0);
});

test('normaliserRisque : conserve l\'id fourni et génère sinon', () => {
  const r = RiskModel.normaliserRisque({ id: 'mon-id', intitule: 'X', probabilite: 1, impact: 1, traitement: 'accepter', statut: 'ouvert' });
  assert.equal(r.id, 'mon-id');
  const r2 = RiskModel.normaliserRisque({ intitule: 'X', probabilite: 1, impact: 1, traitement: 'accepter', statut: 'ouvert' });
  assert.notEqual(r2.id, 'mon-id');
  assert.ok(r2.id.length > 0);
});

test('normaliserRisque : rejette les entrées invalides', () => {
  assert.throws(() => RiskModel.normaliserRisque(null), TypeError);
  assert.throws(() => RiskModel.normaliserRisque({ probabilite: 1, impact: 1, traitement: 'accepter', statut: 'ouvert' }), /intitulé/);
  assert.throws(() => RiskModel.normaliserRisque({ intitule: 'X', probabilite: 9, impact: 1, traitement: 'accepter', statut: 'ouvert' }), RangeError);
  assert.throws(() => RiskModel.normaliserRisque({ intitule: 'X', probabilite: 1, impact: 1, traitement: 'partager', statut: 'ouvert' }), /traitement/);
  assert.throws(() => RiskModel.normaliserRisque({ intitule: 'X', probabilite: 1, impact: 1, traitement: 'accepter', statut: 'fini' }), /statut/);
});

test('creerRisque : alias de normaliserRisque', () => {
  const r = RiskModel.creerRisque({ intitule: 'Ransomware', probabilite: 2, impact: 4, traitement: 'transférer', statut: 'ouvert' });
  assert.equal(r.score, 8);
  assert.equal(r.niveau, 'élevé'); // matrice (2, 4)
});
