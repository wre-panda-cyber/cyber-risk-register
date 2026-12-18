'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const RiskExport = require('../js/export-csv.js');

const EXEMPLE = [{
  id: '1',
  intitule: 'Fuite, données',
  description: 'guillemets "ici"',
  actif: 'CRM',
  menace: 'Phishing',
  vulnerabilite: 'MFA absent',
  probabilite: 3,
  probabiliteLibelle: 'Probable',
  impact: 4,
  impactLibelle: 'Critique',
  score: 12,
  niveau: 'critique',
  traitement: 'réduire',
  responsable: 'RSSI',
  echeance: '2026-06-30',
  statut: 'ouvert',
  dateCreation: '2026-01-01T00:00:00.000Z',
  dateModification: '2026-01-02T00:00:00.000Z',
}];

test('genererCsv : le fichier commence par le BOM UTF-8 (\uFEFF)', () => {
  const csv = RiskExport.genererCsv(EXEMPLE);
  assert.equal(csv.charCodeAt(0), 0xfeff);
  assert.ok(csv.startsWith('﻿'));
  assert.equal(RiskExport.BOM_UTF8.charCodeAt(0), 0xfeff);
});

test('genererCsv : en-tête présent, séparateur ;, fins de ligne CRLF', () => {
  const csv = RiskExport.genererCsv(EXEMPLE);
  const sansBom = csv.slice(1);
  const lignes = sansBom.split('\r\n');
  assert.equal(lignes.length, 3); // en-tête + 1 risque + ligne vide finale
  assert.ok(lignes[0].includes('"Intitulé"'));
  assert.ok(lignes[0].split(';').length > 10);
  assert.ok(sansBom.endsWith('\r\n'));
});

test('genererCsv : échappement des guillemets, points-virgules et valeurs vides', () => {
  const csv = RiskExport.genererCsv(EXEMPLE);
  assert.ok(csv.includes('"Fuite, données"'));
  assert.ok(csv.includes('"guillemets ""ici"""'));
  assert.equal(RiskExport.citationCsv(null), '""');
  assert.equal(RiskExport.citationCsv('a"b'), '"a""b"');
});

test('genererCsv : registre vide = uniquement la ligne d\'en-tête', () => {
  const csv = RiskExport.genererCsv([]);
  const lignes = csv.slice(1).split('\r\n');
  assert.equal(lignes.length, 2);
  assert.ok(lignes[0].startsWith('"ID";'));
});
