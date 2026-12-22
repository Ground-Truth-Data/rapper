import { getContext, setContext } from "svelte";

/** A pill's colour is its depth and nothing else: 1 the top pill (white), then gold, rust, sage and dusk plum
 *  (`--depth-1`…`--depth-5` in mobile.css). Outside 1–5 there is none. */
export const depthColour = (depth: number): string | undefined => (depth >= 1 && depth <= 5 ? `var(--depth-${depth})` : undefined);

const DEPTH = Symbol("nest-depth");
/** 0 outside any nest, 1 in the list, one more inside each nest under it. */
export const listDepth = () => getContext<number>(DEPTH) ?? 0;
export const setNestDepth = (d: number) => setContext(DEPTH, d);
/** A pill's depth: its nest's, and 1 outside any nest. */
export const pillDepth = () => Math.max(1, listDepth());
