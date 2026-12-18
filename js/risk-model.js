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
   * Style de chaque niveau pour la matrice visuelle :
   * - libelle : texte affiché dans la case (lisible en noir et blanc)
   * - motif : symbole distinct par niveau (aucun / une barre / deux barres / croix)
   * - couleurFond / couleurTexte : couple vérifié WCAG AA (contraste >= 4,5:1, testé)
   */
  const NIVEAUX_STYLE = {
    'faible': { libelle: 'faible', motif: '', couleurFond: '#E8F5E9', couleurTexte: '#1B5E20' },
    'moyen': { libelle: 'moyen', motif: '▮', couleurFond: '#FFF3CD', couleurTexte: '#7A5C00' },
    'élevé': { libelle: 'élevé', motif: '▮▮', couleurFond: '#FDE2D0', couleurTexte: '#A63D00' },
    'critique': { libelle: 'critique', motif: '✕', couleurFond: '#FADBD8', couleurTexte: '#922B21' },
  };

  /*
   * Table explicite 4×4 : niveau = MATRICE_NIVEAUX[probabilité - 1][impact - 1].
   * Lignes = probabilité (1 rare → 4 quasi certain), colonnes = impact (1 négligeable → 4 critique).
   * Justification case par case dans MATRICE.md. Le score numérique (produit) reste affiché
   * mais ne sert plus à déterminer le niveau.
   */
  const MATRICE_NIVEAUX = [
    ['faible', 'faible', 'moyen', 'élevé'],     // probabilité 1 — rare
    ['faible', 'moyen', 'moyen', 'élevé'],      // probabilité 2 — possible
    ['moyen', 'moyen', 'élevé', 'critique'],    // probabilité 3 — probable
    ['élevé', 'élevé', 'critique', 'critique'], // probabilité 4 — quasi certain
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

  function calculerNiveau(probabilite, impact) {
    if (!estEntierDans(probabilite, 1, 4)) {
      throw new RangeError('La probabilité doit être un entier entre 1 et 4.');
    }
    if (!estEntierDans(impact, 1, 4)) {
      throw new RangeError("L'impact doit être un entier entre 1 et 4.");
    }
    return MATRICE_NIVEAUX[probabilite - 1][impact - 1];
  }

  /*
   * Compte les risques par cellule de la matrice 4×4.
   * Retourne un tableau 4×4 : [probabilité-1][impact-1] = nombre de risques.
   * La somme de toutes les cellules est toujours égale à risques.length.
   */
  function compterParCellule(risques) {
    const comptes = [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ];
    risques.forEach((r) => {
      if (estEntierDans(r.probabilite, 1, 4) && estEntierDans(r.impact, 1, 4)) {
        comptes[r.probabilite - 1][r.impact - 1] += 1;
      }
    });
    return comptes;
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
    const niveau = calculerNiveau(probabilite, impact);

    const traitement = texte(brut.traitement).toLowerCase();
    if (!TRAITEMENTS.includes(traitement)) {
      throw new Error('Le traitement doit être : ' + TRAITEMENTS.join(', ') + '.');
    }

    const statut = texte(brut.statut).toLowerCase();
    if (!STATUTS.includes(statut)) {
      throw new Error('Le statut doit être : ' + STATUTS.join(', ') + '.');
    }

    const id = texte(brut.id) || genererId();
    return {
      id,
      idCourt: id.slice(0, 6),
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
    NIVEAUX_STYLE,
    MATRICE_NIVEAUX,
    estEntierDans,
    libelleProbabilite,
    libelleImpact,
    calculerScore,
    calculerNiveau,
    compterParCellule,
    normaliserRisque,
    creerRisque,
    genererId,
  };
});
