<!-- One pill of a nested list. A pill that folds and opens is two buttons, each holding what it acts on: the
     label folds, the values open its drawer. One that only folds or only opens is one button over all it draws;
     one that does neither is a plain row. Its colour is its depth, counted from the NestGroups around it. -->
<script lang="ts" module>
import { getContext, setContext } from "svelte";

const DEPTH = Symbol("nest-depth");
const COLORS = ["var(--rt-fg)", "var(--rt-yellow)", "var(--rust)", "var(--rt-sage)", "var(--rt-bronze)"];
/** 0 outside any NestGroup, 1 in the list, one more inside each NestGroup under it. */
export const listDepth = () => getContext<number>(DEPTH) ?? 0;
export const setNestDepth = (d: number) => setContext(DEPTH, d);
export const depthColor = (d: number) => COLORS[Math.min(Math.max(d, 1), COLORS.length) - 1]!;

const STILL = Symbol("pill-still");
/** Inside a pill a chip is a plain span: its tap belongs to the button around it. */
export const inPill = () => getContext<boolean>(STILL) ?? false;
</script>

<script lang="ts">
import type { Snippet } from "svelte";
import GoChevron from "./GoChevron.svelte";

let {
    open,
    ontoggle,
    ongo,
    goLabel,
    small = false,
    detail = false,
    dotted = false,
    dashed = false,
    steel = false,
    bare = false,
    expanded,
    stack,
    glyph,
    children,
    values,
    control,
    corner,
    foot,
    tickBox,
    ontick,
}: {
    /** Set on a pill with children: draws the left chevron. `null` keeps the chevron's space, empty, so a
     *  childless pill lines up with its folding siblings. */
    open?: boolean | null;
    ontoggle?: (e: MouseEvent) => void;
    /** Draws the right ">" and opens the pill's drawer. `null`: nothing to open, and its chips stay plain. */
    ongo?: (() => void) | null;
    goLabel?: string;
    small?: boolean;
    /** A line of small text and one value, never tapped. */
    detail?: boolean;
    /** A calculated value: dotted, unfilled. */
    dotted?: boolean;
    /** An action that holds no value: dashed. */
    dashed?: boolean;
    /** A value you can change right here: a steel track, no ">". Its value sits on a raised `.np-plac`. */
    steel?: boolean;
    /** A right half with no ">": its mark sits in `values` (a star). */
    bare?: boolean;
    /** The fold state of a pill that folds with no chevron: it says aria-expanded and draws nothing. */
    expanded?: boolean;
    /** The label is several rows, centred on the pill. */
    stack?: "middle";
    glyph?: Snippet;
    children: Snippet;
    values?: Snippet;
    /** A field you change right here (an input): it sits beside the pill's buttons, never inside one. */
    control?: Snippet;
    /** Sits in the pill's top right corner, clear of the centred ">". */
    corner?: Snippet;
    /** Sits in the pill's bottom right corner, the corner's mirror under the ">". */
    foot?: Snippet;
    /** Export mode: the tick box, in a column of its own at the left, while the pill slides right past the edge. */
    tickBox?: Snippet;
    ontick?: () => void;
} = $props();

const color = depthColor(listDepth());
const chevron = $derived(!!ongo && !steel && !bare);
setContext(STILL, !!(ontoggle || ongo !== undefined));
</script>

{#snippet face()}
    <span class="np-face">
        {#if open !== undefined}<span class="np-fold np-chev">{#if open !== null}<GoChevron down={open} />{/if}</span>{/if}
        {@render glyph?.()}
        <span class="np-label" class:np-label--alone={glyph && !values && !stack && !corner}>{@render children()}</span>
    </span>
{/snippet}

{#snippet tail()}
    {#if values || chevron || corner || foot}
        <span class="np-tail">
            {@render values?.()}
            {#if chevron || corner || foot}
                <span class="np-end">
                    {#if corner}<span class="np-corner">{@render corner()}</span>{/if}
                    <span class="np-chev np-go">{#if chevron}<GoChevron />{/if}</span>
                    {#if foot}<span class="np-corner np-foot">{@render foot()}</span>{/if}
                </span>
            {/if}
        </span>
    {/if}
{/snippet}

<div class="np" class:np--small={small} class:np--detail={detail} class:np--dotted={dotted} class:np--dashed={dashed} class:np--steel={steel} class:np--stack={stack} class:np--go={ongo} class:np--tick={ontick} style:--c={color}>
    {#if ontick}<button type="button" class="np-tick" aria-label={goLabel} onclick={ontick}>{@render tickBox?.()}</button>{/if}
    {#if ontoggle && ongo}
        <button type="button" class="np-btn np-main" aria-expanded={open ?? expanded} onclick={ontoggle}>{@render face()}</button>
        <button type="button" class="np-btn np-side" aria-label={goLabel} onclick={ongo}>{@render tail()}</button>
    {:else if ontoggle}
        <button type="button" class="np-btn np-one np-main" aria-expanded={open ?? expanded} onclick={ontoggle}>{@render face()} {@render tail()}</button>
    {:else if ongo}
        <button type="button" class="np-btn np-one np-side" aria-label={goLabel} onclick={ongo}>{@render face()} {@render tail()}</button>
    {:else}
        <div class="np-one">{@render face()} {@render tail()}</div>
    {/if}
    {#if control}<span class="np-ctl">{@render control()}</span>{/if}
</div>

<style>
/* Export mode: the pill slides right by the tick's column, and its list clips what goes past the edge. */
.np {
    transition: transform 0.25s ease;
}
.np--tick {
    transform: translateX(44px);
}
.np-tick {
    position: absolute;
    top: 0;
    bottom: 0;
    left: -44px;
    width: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0;
    padding: 0 4px 0 0;
    border: 0;
    background: none;
    color: inherit;
    cursor: pointer;
}
.np {
    position: relative;
    display: flex;
    box-sizing: border-box;
    width: 100%;
    min-height: 46px;
    border: 1.5px solid var(--c);
    border-radius: 14px;
    background: color-mix(in srgb, var(--c) 9%, #000);
    color: var(--rt-fg);
    font-family: var(--rt-font-display);
    font-size: 20px;
}
/* The nib where one button ends and the other begins. */
.np-btn + :is(.np-side, .np-ctl)::before,
.np-btn + :is(.np-side, .np-ctl)::after {
    content: "";
    position: absolute;
    left: 0;
    width: 1px;
    height: 4px;
    background: var(--c);
    opacity: 0.6;
    pointer-events: none;
}
:is(.np-side, .np-ctl)::before {
    top: 0;
}
:is(.np-side, .np-ctl)::after {
    bottom: 0;
}
.np--small {
    min-height: 38px;
    font-size: 17px;
}
.np--detail {
    min-height: 42px;
    font-size: 18px;
}
.np--dotted {
    min-height: 36px;
    border: 2px dotted var(--c);
    background: none;
}
.np--dashed {
    min-height: 36px;
    border-style: dashed;
}
.np--stack {
    min-height: 62px;
}
.np--steel {
    min-height: 52px;
    border-radius: 18px;
    background: linear-gradient(180deg, #3a3a3a 0%, #2c2c2c 100%);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
    font-size: 21px;
}
.np--steel .np-label {
    color: var(--c);
}
/* The raised steel button a steel pill's value sits on. */
.np :global(.np-plac) {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 4px;
    box-sizing: border-box;
    min-width: 120px;
    height: 42px;
    margin: 5px 0;
    padding: 0 14px;
    border-radius: 13px;
    background: var(--rt-btn-neutral-bg);
    box-shadow: 0 2px 0 #111, 0 3px 8px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.12);
    color: #fff;
    font-size: 24px;
    text-shadow: 0 1px 0 #000, 0 2px 2px #000;
    white-space: nowrap;
}
.np-btn,
.np-one {
    flex: 1 1 auto;
    min-width: 0;
    display: flex;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 12.5px;
    background: none;
    color: inherit;
    font: inherit;
    text-align: start;
}
.np-btn {
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
}
.np-main + .np-side {
    flex: none;
    position: relative;
    border-radius: 0 12.5px 12.5px 0;
}
.np-btn:has(+ :is(.np-side, .np-ctl)) {
    border-radius: 12.5px 0 0 12.5px;
}
.np-btn:active {
    background: color-mix(in srgb, var(--rust) 28%, transparent);
}
.np-face {
    flex: 1 1 auto;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 0 12px;
}
.np-face:has(+ .np-tail),
.np-main:has(+ .np-side) > .np-face {
    padding-right: 0;
}
/* Values, then the corner, ">" and foot: 9px from the label and from each other. */
.np-tail {
    flex: none;
    display: flex;
    align-items: center;
    gap: 9px;
    padding-left: 9px;
}
.np-tail:not(:has(> .np-end)) {
    padding-right: 12px;
}
.np-ctl {
    flex: none;
    position: relative;
    display: flex;
    align-items: center;
    padding: 0 12px 0 9px;
}
:is(.np-btn, .np-one):has(~ .np-ctl) > :is(.np-face, .np-tail):last-child {
    padding-right: 0;
}
/* Corner above, chevron dead centre, foot below: the corner has no width of its own, so a long one hangs left
   over the pill instead of narrowing its lines. */
.np-end {
    flex: none;
    align-self: stretch;
    display: grid;
    grid-template-rows: 1fr auto 1fr;
    justify-items: end;
    padding-right: 12px;
}
.np-corner {
    align-self: start;
    width: 0;
    margin: 5px -6px 0 0;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 2px;
    line-height: 1;
    white-space: nowrap;
}
.np-foot {
    grid-row: 3;
    align-self: end;
    margin: 0 -6px 5px 0;
}
/* GoChevron's 24px box carries its own air, pulled back here. */
.np-chev {
    flex: none;
    display: flex;
    color: var(--c);
}
.np-fold {
    width: 24px;
    margin: 0 -6px 0 -5px;
}
.np-go {
    grid-row: 2;
    margin: -5px -7px -5px -6px;
}
.np-label {
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
}
/* A glyph and a plain word, nothing else: the word sits centred, as on boards D, J and N. */
.np-label--alone:not(:has(*)) {
    text-align: center;
    justify-content: center;
}
.np--detail .np-label {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--rt-yellow);
    font: 500 13px var(--rt-font-meta);
}
.np--dotted .np-label {
    color: var(--rt-fg-muted);
}
.np--stack .np-face {
    padding-block: 6px;
}
.np--stack .np-label {
    display: flex;
    flex-direction: column;
    gap: 4px;
    overflow: visible;
    white-space: normal;
    line-height: 1.15;
}
/* A chip on its own line keeps its own width. */
.np--stack .np-label > :global(.id-pill),
.np--stack .np-label > :global(.id-mark) {
    align-self: flex-start;
}
.np :global(.nest-line) {
    max-width: 100%;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
}
.np :global(.nest-line.nest-meta) {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 2px 4px;
    overflow: visible;
    white-space: normal;
    overflow-wrap: anywhere;
}
.np :global(.nest-line.nest-meta > *) {
    flex: none;
    max-width: 100%;
}
.np :global(.nest-value) {
    flex: none;
    display: flex;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
}
.np :global(.nest-value--money) {
    color: var(--rt-yellow);
}
.np :global(.nest-muted) {
    color: #9a9a9a;
}
.np :global(.nest-sage),
:global(.nest-sage) {
    color: var(--rt-fg-muted);
}
:global(.nest-time) {
    color: var(--rust);
    font: 500 12px var(--rt-font-meta);
}
:global(.nest-meta) {
    font: 500 13px var(--rt-font-meta);
}
</style>
