<script module lang="ts">
type Watch = { nests: IntersectionObserver; shown: Set<HTMLElement> };
const watches = new WeakMap<Element, Watch>();

/** Marks the headings held at the top while their nest scrolls under them. Only a nest on screen can hold one, and every
 *  heading is read before any is marked: a list of thousands costs a scroll what its screen does. */
function watchNests(scroller: HTMLElement | null): Watch {
    const shown = new Set<HTMLElement>();
    let frame = 0;
    // One pass a frame, however many scroll events land in it.
    const update = () => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
            frame = 0;
            const pinned = [...shown].map((head) => [head, head.getBoundingClientRect().top > head.parentElement!.getBoundingClientRect().top + 0.5] as const);
            for (const [head, held] of pinned) head.toggleAttribute("data-nest-pinned", held);
        });
    };
    (scroller ?? window).addEventListener("scroll", update, { passive: true });
    const nests = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) shown[isIntersecting ? "add" : "delete"](target.firstElementChild as HTMLElement);
        update();
    }, { root: scroller });
    return { nests, shown };
}

function watchPinned(heading: HTMLElement) {
    const nest = heading.parentElement!;
    let watch: Watch | undefined;
    const frame = requestAnimationFrame(() => {
        let scroller: HTMLElement | null = nest;
        while (scroller && !/^(auto|scroll|hidden)$/.test(getComputedStyle(scroller).overflowY)) scroller = scroller.parentElement;
        const viewport = scroller ?? document.documentElement;
        watch = watches.get(viewport) ?? watchNests(scroller);
        watches.set(viewport, watch);
        watch.nests.observe(nest);
    });
    return {
        destroy() {
            cancelAnimationFrame(frame);
            watch?.nests.unobserve(nest);
            watch?.shown.delete(heading);
        },
    };
}
</script>

<script lang="ts">
import type { Snippet } from "svelte";
import "./Pill.svelte";
import { depthColour, listDepth, setNestDepth } from "./depthColour";

let { children, header, summary, after, parentDepth }: {
    children?: Snippet<[number]>;
    header?: Snippet;
    summary?: Snippet<[number]>;
    /** What follows the nest at the header's own depth, still under its frozen header: a history. */
    after?: Snippet;
    parentDepth?: number;
} = $props();

// svelte-ignore state_referenced_locally
const parent = parentDepth === undefined ? listDepth() : parentDepth;
const depth = parent + 1;
setNestDepth(depth);
let headingBox = $state<DOMRectReadOnly>();
</script>

{#snippet body()}
    <div class="ng" class:nest={parent > 0} class:ng--top={parent === 0} data-nesting data-nest-depth={depth}
        style:--c={depthColour(parent)} style:--nested-colour={depthColour(depth)}>
        {#if parent > 0}<span data-nest-tracer aria-hidden="true"></span>{/if}
        {@render children?.(depth)}
    </div>
{/snippet}

{#if header}
    <div class="branch" data-nest-branch style:--nest-heading-height={`${headingBox?.height ?? 0}px`}>
        <div class="heading" data-nest-title use:watchPinned style:--nested-colour={depthColour(parent)} bind:contentRect={headingBox}>
            {@render header()}
            {#if summary}<div data-nest-summary>{@render summary(parent)}</div>{/if}
        </div>
        {#if children}{@render body()}{/if}
        {#if after}<div class="after" style:--c={depthColour(parent)}>{@render after()}</div>{/if}
    </div>
{:else}
    {#if children}{@render body()}{/if}
    {@render after?.()}
{/if}

<style>
:global(:root) { --nest-row-gap: .45rem; }
.branch, .ng, .heading:has(> [data-nest-summary]) {
    min-inline-size: 0;
    display: flex;
    flex-direction: column;
    gap: var(--nest-gap, var(--nest-row-gap));
}
.ng {
    position: relative;
    --ng-step: var(--nest-inset);
}
.nest {
    padding-inline-start: var(--nest-inset);
    isolation: isolate;
}
.nest > [data-nest-tracer] {
    position: absolute;
    inset-block: 0;
    inset-inline-start: calc(var(--nest-inset) / 2);
    border-inline-start: 1.5px dashed var(--c);
    pointer-events: none;
    /* Over the frozen rows inside its nest, whose surface runs the full width. */
    z-index: 2;
}
.branch > .ng, .after {
    --nest-sticky-offset: calc(var(--nest-parent-offset) + var(--nest-rise) + var(--nest-heading-height));
    --nest-scroll-padding: 0px;
}
.branch > .ng { isolation: isolate; padding-block-start: var(--nest-drop); }
.after { min-inline-size: 0; }
.after:empty { display: none; }
.branch > .nest > [data-nest-tracer] {
    inset-block-start: calc(-1 * var(--nest-gap, var(--nest-row-gap)));
}
.branch {
    --nest-parent-offset: var(--nest-sticky-offset, 0px);
    /* How far a heading's art stands over its top edge, and its words hang under its bottom one: a heading that does sets them. */
    --nest-rise: 0px;
    --nest-drop: 0px;
}
.heading {
    position: sticky;
    inset-block-start: calc(var(--nest-parent-offset) + var(--nest-rise));
    z-index: 1;
    min-inline-size: 0;
}
.heading::before {
    content: "";
    position: absolute;
    /* A heading can hold the gap under it, so its rows never slide up against it. */
    inset: 0 0 calc(-1 * var(--nest-heading-gap, 0px));
    background: var(--nest-surface, var(--rt-bg));
    pointer-events: none;
    z-index: -1;
}
.heading:global([data-nest-pinned])::before {
    inset-block-start: calc(-1 * (var(--nest-scroll-padding, 0px) + var(--nest-rise)));
    box-shadow: 0 0 0 100vmax var(--nest-surface, var(--rt-bg));
    clip-path: inset(0 -100vmax);
}
.heading:has(:global(.rt-shared--own)) + .nest > [data-nest-tracer] {
    border-inline-start: 1.5px solid var(--palette-sky);
}
.ng:not(:has(> :not([data-nest-tracer]))) { display: none; }
.ng--top {
    --tick-w: 30px;
    transition: translate 0.25s ease;
}
.ng--top:has(:global(.np--tick)) {
    translate: var(--tick-w) 0;
}
</style>
