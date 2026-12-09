/** A pill's colour is its depth and nothing else: 1 the top pill (white), then gold, rust, sage and dusk plum
 *  (`--depth-1`…`--depth-5` in mobile.css). Outside 1–5 there is none. */
export const depthColour = (depth: number): string | undefined => (depth >= 1 && depth <= 5 ? `var(--depth-${depth})` : undefined);
