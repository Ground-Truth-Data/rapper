<!-- The one count badge: one size everywhere, on the top right corner of what it wraps. A wide count grows in over the
     art, never out over the title beside it. `beside` stands it before or after a code instead: words have no corner. -->
<script lang="ts">
import type { Snippet } from "svelte";

let { count, beside, children }: { count: number | undefined; beside?: "before" | "after"; children: Snippet } = $props();
</script>

{#snippet badge()}<span class="count" data-count data-count-badge>{count}</span>{/snippet}

{#if count === undefined}
	{@render children()}
{:else}
	<span class="counted" class:beside>
		{#if beside === "before"}{@render badge()}{/if}
		{@render children()}
		{#if beside !== "before"}{@render badge()}{/if}
	</span>
{/if}

<style>
/* A picture has no size of its own: it stops at the slot around it, badge or none. */
.counted { position: relative; display: inline-flex; flex: none; max-inline-size: 100%; }
/* With no art to sit on, it keeps the art's place. */
.counted:not(.beside):has(> .count:only-child) { inline-size: var(--pill-icon-size); block-size: var(--pill-icon-size); }
.count {
	position: absolute;
	inset: 0 -8px auto auto;
	z-index: 1;
	translate: 0 -50%;
	display: grid;
	place-items: center;
	min-inline-size: 16px;
	block-size: 16px;
	padding-inline: 1px;
	border: 2px solid var(--rt-surface);
	box-sizing: border-box;
	border-radius: 8px;
	background: var(--rust);
	color: var(--rt-gold-ink);
	font: 800 10px/1 var(--rt-font-body);
	letter-spacing: normal;
	text-box: trim-both cap alphabetic;
	pointer-events: none;
}
.beside { align-items: center; gap: 6px; }
.beside > .count { position: static; translate: none; min-inline-size: 18px; block-size: 18px; padding-inline: 4px; border: 0; border-radius: 9px; font-size: 12px; }
</style>
