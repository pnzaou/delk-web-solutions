/**
 * Drapeaux dessinés en SVG plutôt qu'en emoji : Windows ne fournit pas de
 * glyphes pour les emoji drapeaux, Chrome y affiche « FR » et « GB » à la place
 * du dessin.
 *
 * Le repère est carré (60 × 60) et non au format officiel 3:2 : les icônes sont
 * affichées dans un cercle, et rogner un rectangle 3:2 en rond ne laisserait
 * voir que la bande centrale du drapeau français. Les proportions internes sont
 * conservées, seule la largeur totale est ramenée à celle de la hauteur, comme
 * dans les jeux d'icônes rondes.
 *
 * Chaque tracé est une fonction de `uid` : le drapeau britannique a besoin d'un
 * `clipPath` pour contrarier ses diagonales rouges, et deux drapeaux sur une
 * même page ne doivent pas porter le même identifiant.
 */
export type FlagName = "fr" | "gb";

export const flagShapes: Record<FlagName, (uid: string) => string> = {
  /** Drapeau de la France : trois bandes verticales d'égale largeur. */
  fr: () =>
    '<path fill="#002654" d="M0 0h20v60H0z"/>' +
    '<path fill="#fff" d="M20 0h20v60H20z"/>' +
    '<path fill="#ED2939" d="M40 0h20v60H40z"/>',

  /** Union Jack : fond bleu, sautoir blanc puis rouge contrarié, croix de
      Saint-Georges blanche puis rouge par-dessus. */
  gb: (uid: string) =>
    `<clipPath id="${uid}-saltire">` +
    '<path d="M30 30h30v30zv30H0zH0V0zV0h30z"/>' +
    "</clipPath>" +
    '<path fill="#012169" d="M0 0h60v60H0z"/>' +
    '<path stroke="#fff" stroke-width="12" d="M-6 -6 66 66M66 -6 -6 66"/>' +
    `<path stroke="#C8102E" stroke-width="8" clip-path="url(#${uid}-saltire)" d="M-6 -6 66 66M66 -6 -6 66"/>` +
    '<path stroke="#fff" stroke-width="20" d="M30 0v60M0 30h60"/>' +
    '<path stroke="#C8102E" stroke-width="12" d="M30 0v60M0 30h60"/>',
};
