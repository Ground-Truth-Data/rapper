<!-- A row of pins on a steel track, each its own button, the current one the same icon drawn bigger on a placard
     poking out of the top. Every pin keeps its size: when they outgrow the track it scrolls sideways. `more` is a
     button of its own at the far end. -->
<script lang="ts">
import { depthColor, listDepth } from "./NestPill.svelte";

let {
    items,
    current,
    onpick,
    more,
    onmore,
    moreLabel,
    color = depthColor(listDepth()),
}: {
    /** `name` is what each pin reads aloud. */
    items: readonly { src: string; label?: string; name: string }[];
    /** Index of the pin on the placard. */
    current: number;
    onpick: (i: number) => void;
    /** The word at the far end, when the row is not all there is. */
    more?: string;
    onmore?: () => void;
    moreLabel?: string;
    /** The border; the depth colour unless the board says otherwise. */
    color?: string;
} = $props();

let track = $state<HTMLElement>();
// The picked pin scrolls into the track, never the page.
$effect(() => {
    const on = track?.children[current] as HTMLElement | undefined;
    if (!track || !on) return;
    track.scrollLeft = Math.min(on.offsetLeft, Math.max(track.scrollLeft, on.offsetLeft + on.offsetWidth - track.clientWidth));
});
</script>

<div class="pr" style:--c={color} data-pinrow>
    <div class="pt" data-pinscroll bind:this={track}>
        {#each items as p, i (i)}
            <button type="button" class="pc" class:on={i === current} aria-label={p.name} aria-pressed={i === current} onclick={() => onpick(i)}>
                <span class="plw"><img src={p.src} alt="" /></span>
                {#if p.label}<span class="pl">{p.label}</span>{/if}
            </button>
        {/each}
    </div>
    {#if more && onmore}<button type="button" class="pm" aria-label={moreLabel} onclick={onmore}>{more}</button>{/if}
</div>

<style>
.pr {
    --lift: 28px;
    display: flex;
    align-items: flex-end;
    box-sizing: border-box;
    height: 91px;
    padding: 0 6px 7px;
    border: 1.5px solid var(--c);
    border-radius: var(--rt-r);
    background: linear-gradient(180deg, #3a3a3a 0%, #2c2c2c 100%);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
}
/* A scroller clips its overflow both ways, so it reaches up past the border by --lift: the chosen pin rises into
   that room over the pill above, and only the scroller's buttons take a tap there. */
.pt {
    flex: 1;
    min-width: 0;
    position: relative;
    display: flex;
    align-items: flex-end;
    margin-top: calc(-1 * var(--lift));
    padding-top: var(--lift);
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    pointer-events: none;
}
.pt::-webkit-scrollbar {
    display: none;
}
/* Fixed slots, so a row of many ends on a pin cut by the edge: there is more to scroll to. */
.pc {
    flex: 0 0 54px;
    scroll-snap-align: start;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 0;
    padding: 0;
    border: 0;
    background: none;
    font: inherit;
    cursor: pointer;
    pointer-events: auto;
    -webkit-tap-highlight-color: transparent;
}
/* Sized by height with its own width; max-width: none, or preflight squeezes it in a narrow slot. */
.pc img {
    display: block;
    height: 46px;
    width: auto;
    max-width: none;
}
.plw {
    position: relative;
    display: block;
}
/* The negative margin takes back the extra height, so the row never grows and the pin pokes over the pill above. */
/* The chosen slot grows to its whole name. */
.pc.on {
    flex: 0 0 auto;
    min-width: 80px;
}
.on .pl {
    width: auto;
    padding: 0 4px;
}
.on .plw {
    z-index: 1;
    margin-top: -28px;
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
    height: 74px;
    position: relative;
    filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.7));
}
/* A name stays under its own pin: a long one is cut, never wrapped into its neighbour's. */
.pl {
    align-self: stretch;
    /* Adds nothing to the slot's width: the pin sets it, the name is cut to it. */
    width: 0;
    min-width: 100%;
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
    align-self: center;
    margin: 0;
    padding: 0 4px;
    border: 0;
    background: none;
    color: var(--rt-yellow);
    font-family: var(--rt-font-display);
    font-size: 18px;
    cursor: pointer;
}
</style>
