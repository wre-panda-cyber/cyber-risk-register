/*
 * risk-model.js — Modèle de données et calcul de score d'un risque cyber.
 * Fonctions pures, utilisables dans le navigateur (window.RiskModel)
 * et dans Node.js (module.exports) pour les tests unitaires.
 * Concepts inspirés de la matrice ISO/IEC 27005 et d'EBIOS Risk Manager,
 * réécrits ici sans reprendre de code externe.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.RiskModel = api;
  }
})(typeof self !== 'undefined' ? self : globalThis, function () {
  'use strict';

  const PROBABILITES = [
    { valeur: 1, libelle: 'Rare' },
    { valeur: 2, libelle: 'Possible' },
    { valeur: 3, libelle: 'Probable' },
    { valeur: 4, libelle: 'Quasi certain' },
  ];

  const IMPACTS = [
    { valeur: 1, libelle: 'Négligeable' },
    { valeur: 2, libelle: 'Limité' },
    { valeur: 3, libelle: 'Important' },
    { valeur: 4, libelle: 'Critique' },
  ];

  const TRAITEMENTS = ['accepter', 'réduire', 'transférer', 'éviter'];

  const STATUTS = ['ouvert', 'en cours', 'clos'];

  const NIVEAUX = ['faible', 'moyen', 'élevé', 'critique'];

  /*
   * Seuils de niveau à partir du score (probabilité × impact, 1 à 16) :
   *   - faible    : score 1 à 4
   *   - moyen     : score 5 à 8
   *   - élevé     : score 9 à 12
   *   - critique  : score 13 à 16
   */
  const SEUILS = [
    { niveau: 'faible', min: 1, max: 4 },
    { niveau: 'moyen', min: 5, max: 8 },
    { niveau: 'élevé', min: 9, max: 12 },
    { niveau: 'critique', min: 13, max: 16 },
  ];

  function estEntierDans(valeur, min, max) {
    return Number.isInteger(valeur) && valeur >= min && valeur <= max;
  }

  function libelleProbabilite(valeur) {
    const trouve = PROBABILITES.find((p) => p.valeur === valeur);
    return trouve ? trouve.libelle : '';
  }

  function libelleImpact(valeur) {
    const trouve = IMPACTS.find((i) => i.valeur === valeur);
    return trouve ? trouve.libelle : '';
  }

  function calculerScore(probabilite, impact) {
    if (!estEntierDans(probabilite, 1, 4)) {
      throw new RangeError('La probabilité doit être un entier entre 1 et 4.');
    }
    if (!estEntierDans(impact, 1, 4)) {
      throw new RangeError("L'impact doit être un entier entre 1 et 4.");
    }
    return probabilite * impact;
  }

  function calculerNiveau(score) {
    if (!estEntierDans(score, 1, 16)) {
      throw new RangeError('Le score doit être un entier entre 1 et 16.');
    }
    const seuil = SEUILS.find((s) => score >= s.min && score <= s.max);
    return seuil ? seuil.niveau : 'critique';
  }

  function calculerNiveauPour(probabilite, impact) {
    return calculerNiveau(calculerScore(probabilite, impact));
  }

  function genererId() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return 'risk-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }

  /*
   * Normalise et valide un objet risque brut.
   * Lève une Error si un champ obligatoire est invalide.
   * Retourne un nouvel objet risque complet et immuable en entrée.
   */
  function normaliserRisque(brut) {
    if (!brut || typeof brut !== 'object') {
      throw new TypeError('Le risque doit être un objet.');
    }
    const texte = (v) => (typeof v === 'string' ? v.trim() : '');

    const intitule = texte(brut.intitule);
    if (!intitule) {
      throw new Error("L'intitulé du risque est obligatoire.");
    }

    const probabilite = Number(brut.probabilite);
    const impact = Number(brut.impact);
    const score = calculerScore(probabilite, impact);
    const niveau = calculerNiveau(score);

    const traitement = texte(brut.traitement).toLowerCase();
    if (!TRAITEMENTS.includes(traitement)) {
      throw new Error('Le traitement doit être : ' + TRAITEMENTS.join(', ') + '.');
    }

    const statut = texte(brut.statut).toLowerCase();
    if (!STATUTS.includes(statut)) {
      throw new Error('Le statut doit être : ' + STATUTS.join(', ') + '.');
    }

    return {
      id: texte(brut.id) || genererId(),
      intitule,
      description: texte(brut.description),
      actif: texte(brut.actif),
      menace: texte(brut.menace),
      vulnerabilite: texte(brut.vulnerabilite),
      probabilite,
      probabiliteLibelle: libelleProbabilite(probabilite),
      impact,
      impactLibelle: libelleImpact(impact),
      score,
      niveau,
      traitement,
      responsable: texte(brut.responsable),
      echeance: texte(brut.echeance),
      statut,
      dateCreation: texte(brut.dateCreation) || new Date().toISOString(),
      dateModification: new Date().toISOString(),
    };
  }

  function creerRisque(donnees) {
    return normaliserRisque(donnees);
  }

  return {
    PROBABILITES,
    IMPACTS,
    TRAITEMENTS,
    STATUTS,
    NIVEAUX,
    SEUILS,
    estEntierDans,
    libelleProbabilite,
    libelleImpact,
    calculerScore,
    calculerNiveau,
    calculerNiveauPour,
    normaliserRisque,
    creerRisque,
    genererId,
  };
});
