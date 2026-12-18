/*
 * import-json.js — Validation d'un fichier d'export JSON avant import.
 * Navigateur (window.RiskImport) et Node.js (module.exports).
 */
(function (root, factory) {
  const RiskModel = (typeof module !== 'undefined' && module.exports)
    ? require('./risk-model.js')
    : root.RiskModel;
  const api = factory(RiskModel);
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.RiskImport = api;
  }
})(typeof self !== 'undefined' ? self : globalThis, function (RiskModel) {
  'use strict';

  /*
   * Reçoit le texte du fichier. Retourne un tableau de risques normalisés.
   * Lève une Error avec message clair si le fichier est invalide.
   * Accepte un tableau brut ou l'objet d'export { risques: [...] }.
   */
  function parserImportJson(texte) {
    let parse;
    try {
      parse = JSON.parse(texte);
    } catch (e) {
      throw new Error('JSON illisible (' + e.message + ')');
    }
    const liste = Array.isArray(parse) ? parse : parse && parse.risques;
    if (!Array.isArray(liste)) {
      throw new Error('format inattendu : tableau de risques ou objet { risques: [...] } attendu');
    }
    return liste.map((x) => RiskModel.normaliserRisque(x));
  }

  return { parserImportJson };
});
