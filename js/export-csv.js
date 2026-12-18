/*
 * export-csv.js — Génération CSV du registre (séparateur ;, UTF-8 avec BOM pour Excel).
 * Utilisable dans le navigateur (window.RiskExport) et dans Node.js (module.exports).
 */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.RiskExport = api;
  }
})(typeof self !== 'undefined' ? self : globalThis, function () {
  'use strict';

  const BOM_UTF8 = '﻿';

  const COLONNES_EXPORT = [
    ['id', 'ID'], ['intitule', 'Intitulé'], ['description', 'Description'],
    ['actif', 'Actif concerné'], ['menace', 'Menace'], ['vulnerabilite', 'Vulnérabilité'],
    ['probabilite', 'Probabilité'], ['probabiliteLibelle', 'Probabilité (libellé)'],
    ['impact', 'Impact'], ['impactLibelle', 'Impact (libellé)'],
    ['score', 'Score'], ['niveau', 'Niveau'],
    ['traitement', 'Traitement'], ['responsable', 'Responsable'], ['echeance', 'Échéance'],
    ['statut', 'Statut'], ['dateCreation', 'Date de création'], ['dateModification', 'Date de modification'],
  ];

  function citationCsv(valeur) {
    const texte = String(valeur == null ? '' : valeur);
    return '"' + texte.replace(/"/g, '""') + '"';
  }

  function genererCsv(risques) {
    const lignes = [COLONNES_EXPORT.map((c) => citationCsv(c[1])).join(';')];
    risques.forEach((r) => {
      lignes.push(COLONNES_EXPORT.map((c) => citationCsv(r[c[0]])).join(';'));
    });
    return BOM_UTF8 + lignes.join('\r\n') + '\r\n';
  }

  return { BOM_UTF8, COLONNES_EXPORT, citationCsv, genererCsv };
});
