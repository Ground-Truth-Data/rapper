<!-- A box's name on steel: SpeciesSeedlot on a steel plaque. A button when it has a job, else a plain span. `inset` is
  the gap to the rounded thing it sits in, so its corner stays concentric with that one's. The caller sizes it (height,
  flex) from outside. -->
<script lang="ts">
import type { Snippet } from "svelte";
import SpeciesSeedlot from "./SpeciesSeedlot.svelte";

let {
    species = "",
    tag = "",
    onclick,
    pressed,
    disabled,
    inset = 0,
    children,
    ...hooks
}: {
    species?: string;
    tag?: string;
    onclick?: (e: MouseEvent & { currentTarget: HTMLElement }) => void;
    pressed?: boolean;
    disabled?: boolean;
    inset?: number;
    /** In place of species and tag. */
    children?: Snippet;
    [hook: `data-${string}` | `aria-${string}`]: unknown;
} = $props();
</script>

<svelte:element this={onclick ? "button" : "span"} type={onclick && "button"} class="box-name" aria-pressed={pressed} {disabled} {onclick} style:--bxn-in="{inset}px" {...hooks}
    >{#if children}{@render children()}{:else}<SpeciesSeedlot {species} seedlot={tag} />{/if}</svelte:element
>

<style>
.box-name {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    box-sizing: border-box;
    /* Its row's height at least, and taller when its two lines need it: the ink never leaves the plaque. */
    min-height: 100%;
    margin: 0;
    padding: 6px 10px;
    border: 0;
    border-radius: calc(var(--rt-r) - var(--bxn-in));
    background: var(--rt-btn-neutral-bg);
    box-shadow: var(--rt-shadow-btn);
    color: #fff;
    font: inherit;
    line-height: 1.05;
    text-align: left;
    text-shadow: 0 1px 0 #000;
}
/* Rises under the mouse and sinks under the finger, as every steel button does (mobile.css). */
@media (hover: hover) {
    button.box-name:enabled:hover {
        filter: brightness(1.15);
        box-shadow: var(--rt-shadow-btn-lift);
    }
}
button.box-name:enabled:active {
    filter: none;
    box-shadow: var(--rt-shadow-btn-press);
}
.box-name[aria-pressed="true"] {
    outline: 3px solid var(--rt-yellow);
    outline-offset: -3px;
}
.box-name:disabled {
    opacity: 0.35;
}
</style>
