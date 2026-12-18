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

test('calculerNiveau : bornes de chaque seuil', () => {
  // faible : 1 à 4
  assert.equal(RiskModel.calculerNiveau(1), 'faible');
  assert.equal(RiskModel.calculerNiveau(4), 'faible');
  // moyen : 5 à 8
  assert.equal(RiskModel.calculerNiveau(5), 'moyen');
  assert.equal(RiskModel.calculerNiveau(8), 'moyen');
  // élevé : 9 à 12
  assert.equal(RiskModel.calculerNiveau(9), 'élevé');
  assert.equal(RiskModel.calculerNiveau(12), 'élevé');
  // critique : 13 à 16
  assert.equal(RiskModel.calculerNiveau(13), 'critique');
  assert.equal(RiskModel.calculerNiveau(16), 'critique');
});

test('bornes de chaque seuil de niveau, testées une par une', () => {
  // faible : 1 à 4
  assert.equal(RiskModel.calculerNiveau(1), 'faible', 'borne min faible');
  assert.equal(RiskModel.calculerNiveau(4), 'faible', 'borne max faible');
  assert.equal(RiskModel.calculerNiveau(5), 'moyen', 'borne min moyen = max faible + 1');
  // moyen : 5 à 8
  assert.equal(RiskModel.calculerNiveau(8), 'moyen', 'borne max moyen');
  assert.equal(RiskModel.calculerNiveau(9), 'élevé', 'borne min élevé = max moyen + 1');
  // élevé : 9 à 12
  assert.equal(RiskModel.calculerNiveau(12), 'élevé', 'borne max élevé');
  assert.equal(RiskModel.calculerNiveau(13), 'critique', 'borne min critique = max élevé + 1');
  // critique : 13 à 16
  assert.equal(RiskModel.calculerNiveau(16), 'critique', 'borne max critique');
});

test('calculerNiveau : couvre tous les scores de 1 à 16 sans trou', () => {
  const attendu = {
    1: 'faible', 2: 'faible', 3: 'faible', 4: 'faible',
    5: 'moyen', 6: 'moyen', 7: 'moyen', 8: 'moyen',
    9: 'élevé', 10: 'élevé', 11: 'élevé', 12: 'élevé',
    13: 'critique', 14: 'critique', 15: 'critique', 16: 'critique',
  };
  for (let score = 1; score <= 16; score += 1) {
    assert.equal(RiskModel.calculerNiveau(score), attendu[score], 'score ' + score);
  }
});

test('calculerNiveau : rejette les scores hors de 1..16', () => {
  assert.throws(() => RiskModel.calculerNiveau(0), RangeError);
  assert.throws(() => RiskModel.calculerNiveau(17), RangeError);
  assert.throws(() => RiskModel.calculerNiveau(-3), RangeError);
});

test('calculerNiveauPour : combinaison probabilité × impact', () => {
  assert.equal(RiskModel.calculerNiveauPour(1, 1), 'faible'); // 1
  assert.equal(RiskModel.calculerNiveauPour(2, 2), 'faible'); // 4
  assert.equal(RiskModel.calculerNiveauPour(4, 4), 'critique'); // 16
  assert.equal(RiskModel.calculerNiveauPour(3, 3), 'élevé'); // 9
  assert.equal(RiskModel.calculerNiveauPour(2, 3), 'moyen'); // 6
  assert.equal(RiskModel.calculerNiveauPour(4, 2), 'moyen'); // 8
  assert.equal(RiskModel.calculerNiveauPour(4, 3), 'élevé'); // 12
  assert.equal(RiskModel.calculerNiveauPour(3, 4), 'élevé'); // 12
  assert.equal(RiskModel.calculerNiveauPour(4, 4), 'critique'); // 16 (borne max)
  assert.equal(RiskModel.calculerNiveauPour(3, 3), 'élevé'); // 9 (borne min élevé)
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
  assert.equal(r.niveau, 'élevé');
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
  assert.equal(r.niveau, 'moyen');
});
