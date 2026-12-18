'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const RiskImport = require('../js/import-json.js');

test('import JSON : accepte le format d\'export { risques: [...] }', () => {
  const exportJson = JSON.stringify({
    exporteLe: '2026-01-01T00:00:00.000Z',
    nombre: 1,
    risques: [{ id: 'abc123def456', intitule: 'Test', probabilite: 2, impact: 3, traitement: 'réduire', statut: 'ouvert' }],
  });
  const importes = RiskImport.parserImportJson(exportJson);
  assert.equal(importes.length, 1);
  assert.equal(importes[0].id, 'abc123def456');
  assert.equal(importes[0].niveau, 'moyen');
});

test('import JSON : accepte aussi un tableau brut', () => {
  const importes = RiskImport.parserImportJson('[{"intitule":"X","probabilite":1,"impact":1,"traitement":"accepter","statut":"ouvert"}]');
  assert.equal(importes.length, 1);
});

test('import JSON : refuse un fichier non JSON avec message clair', () => {
  assert.throws(() => RiskImport.parserImportJson('ceci n est pas du json'), /JSON illisible/);
});

test('import JSON : refuse un JSON valide mais au mauvais format', () => {
  assert.throws(() => RiskImport.parserImportJson('{"foo": 1}'), /format inattendu/);
  assert.throws(() => RiskImport.parserImportJson('42'), /format inattendu/);
});

test('import JSON : refuse un risque invalide dans la liste', () => {
  const invalide = JSON.stringify({ risques: [{ intitule: '', probabilite: 9, impact: 1, traitement: 'accepter', statut: 'ouvert' }] });
  assert.throws(() => RiskImport.parserImportJson(invalide));
});
