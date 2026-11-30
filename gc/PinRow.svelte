<!-- A row of pins on a steel track, the current one bigger on a placard poking out of the top, like an odometer.
     Two halves and nothing else to tap: the host says what each does (the cache's next colour and its library).
     With `onpick` each pin is its own button instead, and there are no halves (a block's caches); `more` is then a
     button of its own when `onmore` is given. -->
<script lang="ts">
import { depthColor, listDepth } from "./NestPill.svelte";

let {
    items,
    current = 0,
    onleft,
    onright,
    onpick,
    onmore,
    leftLabel,
    rightLabel,
    moreLabel,
    more,
    color = depthColor(listDepth()),
}: {
    /** `name` is what a pin you can pick reads aloud. */
    items: readonly { src: string; label?: string; name?: string }[];
    /** Index of the pin on the placard. */
    current?: number;
    onleft?: () => void;
    onright?: () => void;
    /** Each pin picks itself. */
    onpick?: (i: number) => void;
    onmore?: () => void;
    leftLabel?: string;
    rightLabel?: string;
    moreLabel?: string;
    /** The word at the far end, when the row is not all there is. */
    more?: string;
    /** The border; the depth colour unless the board says otherwise. */
    color?: string;
} = $props();
</script>

<div class="pr" style:--c={color} data-pinrow>
    {#each items as p, i (i)}
        {#snippet pinArt()}
            <span class="plw"><img src={p.src} alt="" /></span>
            {#if p.label}<span class="pl">{p.label}</span>{/if}
        {/snippet}
        {#if onpick}
            <button type="button" class="pc" class:on={i === current} aria-label={p.name} aria-pressed={i === current} onclick={() => onpick(i)}>{@render pinArt()}</button>
        {:else}
            <span class="pc" class:on={i === current}>{@render pinArt()}</span>
        {/if}
    {/each}
    {#if more && onpick && onmore}<button type="button" class="pc pm" aria-label={moreLabel} onclick={onmore}>{more}</button>
    {:else if more}<span class="pc pm">{more}</span>{/if}
    {#if !onpick}
    <button type="button" class="half l" aria-label={leftLabel} disabled={!onleft} onclick={onleft}></button>
    <button type="button" class="half r" aria-label={rightLabel} disabled={!onright} onclick={onright}></button>
    {/if}
</div>

<style>
.pr {
    position: relative;
    display: flex;
    align-items: stretch;
    box-sizing: border-box;
    padding: 7px 6px;
    border: 1.5px solid var(--c);
    border-radius: 20px;
    background: linear-gradient(180deg, #3a3a3a 0%, #2c2c2c 100%);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
}
.pc {
    flex: 1 1 0;
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: center;
    pointer-events: none;
}
/* The chosen pin takes real room and pushes the others aside. */
.pc.on {
    flex-grow: 1.6;
}
button.pc {
    margin: 0;
    padding: 0;
    border: 0;
    background: none;
    font: inherit;
    cursor: pointer;
    pointer-events: auto;
    -webkit-tap-highlight-color: transparent;
}
/* Sized by width, never squeezed or scaled: each pin keeps its own shape. */
.pc img {
    display: block;
    width: 100%;
    height: auto;
}
.plw {
    position: relative;
    display: block;
    width: min(100%, 40px);
}
/* The negative margin takes back the extra height, so the row never grows and the pin pokes over the pill above. */
.on .plw {
    z-index: 1;
    width: min(100%, 64px);
    margin-top: -48px;
}
.on .plw::before {
    content: "";
    position: absolute;
    left: -1px;
    right: -1px;
    bottom: -3px;
    height: 82%;
    border-radius: 12px;
    background: var(--rt-btn-neutral-bg);
    box-shadow: 0 2px 0 #111, 0 3px 8px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.12);
}
.on img {
    position: relative;
    filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.7));
}
/* A name stays under its own pin: a long one is cut, never wrapped into its neighbour's. */
.pl {
    align-self: stretch;
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
    padding: 0 2px;
    margin-top: 4px;
    color: #fff;
    font: 500 15px var(--rt-font-meta);
    text-shadow: 0 1px 0 #000;
}
.pm {
    flex: none;
    padding: 0 4px;
    align-self: center;
    display: flex;
    justify-content: center;
    color: var(--rt-yellow);
    font-family: var(--rt-font-display);
    font-size: 18px;
}
.half {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 50%;
    margin: 0;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
}
.l {
    left: 0;
    border-radius: 18.5px 0 0 18.5px;
}
.r {
    right: 0;
    border-radius: 0 18.5px 18.5px 0;
}
.half:enabled:active {
    background: color-mix(in srgb, var(--rust) 28%, transparent);
}
.half:disabled {
    cursor: default;
}
</style>
