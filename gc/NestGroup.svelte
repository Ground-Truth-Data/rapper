<script lang="ts">
import type { Snippet } from "svelte";
import "./Pill.svelte";
import { depthColour, listDepth, setNestDepth } from "./depthColour";

let { children, header, parentDepth }: {
    children?: Snippet<[number]>;
    header?: Snippet;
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
        {@render children?.(depth)}
    </div>
{/snippet}

{#if header}
    <div class="branch" style:--nest-heading-height={`${headingBox?.height ?? 0}px`}>
        <div class="heading" data-nest-title style:--nested-colour={depthColour(parent)} bind:contentRect={headingBox}>{@render header()}</div>
        {#if children}{@render body()}{/if}
    </div>
{:else if children}
    {@render body()}
{/if}

<style>
:global(:root) { --nest-row-gap: .45rem; }
.branch, .ng {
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
}
.nest::before {
    content: "";
    position: absolute;
    inset-block: 0;
    inset-inline-start: calc(var(--nest-inset) / 2);
    border-inline-start: 1.5px dashed var(--nest-tracer, var(--c));
    pointer-events: none;
}
.branch > .ng {
    --nest-sticky-offset: calc(var(--nest-parent-offset) + var(--nest-heading-height));
    --nest-scroll-padding: 0px;
    isolation: isolate;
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
    inset-block-start: calc(-1 * var(--nest-scroll-padding, 0px));
    background: var(--nest-surface, var(--rt-bg));
    box-shadow: 0 0 0 100vmax var(--nest-surface, var(--rt-bg));
    clip-path: inset(0 -100vmax);
    pointer-events: none;
    z-index: -1;
}
.heading:has(:global(.rt-shared--own)) + .nest {
    --nest-tracer: var(--palette-sky);
}
.ng:not(:has(> *)) { display: none; }
.ng--top {
    --tick-w: 30px;
    transition: translate 0.25s ease;
}
.ng--top:has(:global(.np--tick)) {
    translate: var(--tick-w) 0;
}
</style>
