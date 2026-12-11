<script lang="ts">
import type { Snippet } from "svelte";
import "./Pill.svelte";
import { depthColour, listDepth, setNestDepth } from "./depthColour";

let { children, header, parentDepth }: {
    children: Snippet<[number]>;
    header?: Snippet;
    parentDepth?: number;
} = $props();

// svelte-ignore state_referenced_locally
const parent = parentDepth === undefined ? listDepth() : parentDepth;
const depth = parent + 1;
setNestDepth(depth);
</script>

{#snippet body()}
    <div class="ng" class:nest={parent > 0} class:ng--top={parent === 0} data-nesting data-nest-depth={depth}
        style:--c={depthColour(parent)} style:--nested-colour={depthColour(depth)}>
        {@render children(depth)}
    </div>
{/snippet}

{#if header}
    <div class="branch">
        <div class="heading" data-nest-title>{@render header()}</div>
        {@render body()}
    </div>
{:else}
    {@render body()}
{/if}

<style>
.branch, .ng {
    min-inline-size: 0;
    display: flex;
    flex-direction: column;
    gap: var(--nest-gap, .45rem);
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
    isolation: isolate;
}
.heading {
    position: sticky;
    inset-block-start: 0;
    z-index: 1;
    min-inline-size: 0;
    background: var(--rt-bg, #111);
}
.heading::before {
    content: "";
    position: absolute;
    inset: calc(-1 * var(--nest-gap, .45rem));
    background: inherit;
    pointer-events: none;
    z-index: -1;
}
.heading:has(:global(.rt-shared--own)) + .nest {
    --nest-tracer: var(--palette-sky);
}
.ng:empty { display: none; }
.ng--top {
    --tick-w: 30px;
    transition: translate 0.25s ease;
}
.ng--top:has(:global(.np--tick)) {
    translate: var(--tick-w) 0;
}
</style>
