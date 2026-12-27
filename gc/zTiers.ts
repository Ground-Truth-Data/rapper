// The teaching hands' place in the z ladder: above every app surface, below
// the modal popovers. Never hand-type a z for a hand; never fix a buried hand
// by out-bidding a sibling. Ladder: 9999 sheets
// · 10500 hands + share quad · 10600 every overlay-root surface (input popovers, side drawers, confirm and
// link dialogs: one tier, the last opened on top) · 10610 field menus · 10620 a held thing's bubble. The pointer hand, its tap ring
// and the loupe top them all (mobile.css).

export const Z_HANDS = 10500;

/** Full-scrim modal surfaces eclipse even the hands. Scrim at this value, card at +1. */
export const Z_OVER_HANDS = Z_HANDS + 100;

/** A hand pointing INTO a modal belongs to that modal: above its card, under its field menus. */
export const Z_HANDS_IN_MODAL = Z_OVER_HANDS + 2;

/** A dropdown owned by a field inside a popover: a sibling of the opaque card, so it must outrank it. */
export const Z_FIELD_MENU = Z_OVER_HANDS + 10;

/** The bubble over a held icon or person: over every drawer and menu, and under the pointer that taps it. */
export const Z_BUBBLE = Z_FIELD_MENU + 10;
