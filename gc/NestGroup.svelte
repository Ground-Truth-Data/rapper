<script module lang="ts">
const headingWatches = new WeakMap<Element, { headings: Set<HTMLElement>; update(): void }>();
const isPinned = (head: HTMLElement) =>
    head.getBoundingClientRect().top > head.parentElement!.getBoundingClientRect().top + 0.5;
/** Its top has gone under the frozen heading of the nest it sits in. */
function isUnder(head: HTMLElement) {
    const above = head.parentElement!.parentElement!.closest("[data-nest-branch]")?.firstElementChild;
    return above != null && head.getBoundingClientRect().top < above.getBoundingClientRect().bottom - 0.5;
}

function watchPinned(heading: HTMLElement) {
    let disconnect: (() => void) | undefined;
    const frame = requestAnimationFrame(() => {
        disconnect = monitorPinned(heading);
    });
    return {
        destroy() {
            cancelAnimationFrame(frame);
            disconnect?.();
        },
    };
}

function monitorPinned(heading: HTMLElement) {
    let scroller = heading.parentElement;
    while (scroller && !/^(auto|scroll|hidden)$/.test(getComputedStyle(scroller).overflowY)) {
        scroller = scroller.parentElement;
    }
    const viewport = scroller ?? document.documentElement;
    const target = scroller ?? window;
    let watch = headingWatches.get(viewport);
    if (!watch) {
        const headings = new Set<HTMLElement>();
        const update = () => {
            const read = Array.from(headings, (head) => ({ head, pinned: isPinned(head), under: isUnder(head) }));
            for (const { head, pinned, under } of read) {
                head.toggleAttribute("data-nest-pinned", pinned);
                head.toggleAttribute("data-nest-under", under);
            }
        };
        watch = { headings, update };
        headingWatches.set(viewport, watch);
        target.addEventListener("scroll", update, { passive: true });
    }
    const { headings, update } = watch;
    headings.add(heading);
    heading.toggleAttribute("data-nest-pinned", isPinned(heading));
    return () => {
        headings.delete(heading);
        if (headings.size) return;
        target.removeEventListener("scroll", update);
        headingWatches.delete(viewport);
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
    border-inline-start: 1.5px dashed var(--nest-tracer, var(--c));
    pointer-events: none;
    /* Over the frozen rows inside its nest, whose surface runs the full width. */
    z-index: 2;
}
.branch > .ng, .after {
    --nest-sticky-offset: calc(var(--nest-parent-offset) + var(--nest-heading-height));
    --nest-scroll-padding: 0px;
}
.branch > .ng { isolation: isolate; }
.after { min-inline-size: 0; }
.after:empty { display: none; }
/* The nest's line runs on through what follows it. */
.nest:has(+ .after:not(:empty)) > [data-nest-tracer] {
    inset-block-end: calc(-1 * var(--nest-gap, var(--nest-row-gap)));
}
.nest + .after { --nest-line-on: 1.5px dashed var(--c); }
.branch:has(> .after) > .heading::after {
    content: "";
    position: absolute;
    inset-block: 0 calc(-1 * var(--nest-gap, var(--nest-row-gap)));
    inset-inline-start: calc(var(--nest-inset) / 2);
    border-inline-start: var(--nest-line-on, 0);
    pointer-events: none;
}
.branch > .nest > [data-nest-tracer] {
    inset-block-start: calc(-1 * var(--nest-gap, var(--nest-row-gap)));
}
.branch {
    --nest-parent-offset: var(--nest-sticky-offset, 0px);
}
.heading {
    position: sticky;
    inset-block-start: var(--nest-parent-offset);
    z-index: 1;
    min-inline-size: 0;
}
.heading::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--nest-surface, var(--rt-bg));
    pointer-events: none;
    z-index: -1;
}
.heading:global([data-nest-pinned])::before {
    inset-block-start: calc(-1 * var(--nest-scroll-padding, 0px));
    box-shadow: 0 0 0 100vmax var(--nest-surface, var(--rt-bg));
    clip-path: inset(0 -100vmax);
}
/* A row is whole or gone, never a slice of text under a frozen one. */
.heading { transition: opacity 0.12s; }
.heading:global([data-nest-under]) { opacity: 0; pointer-events: none; }
.heading:has(:global(.rt-shared--own)) + .nest {
    --nest-tracer: var(--palette-sky);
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
