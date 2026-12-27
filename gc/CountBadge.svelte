<!-- The one count badge: one size everywhere, on the top right corner of what it wraps. A wide count grows in over the
     art, never out over the title beside it. -->
<script lang="ts">
import type { Snippet } from "svelte";

let { count, children }: { count: number | undefined; children: Snippet } = $props();
</script>

{#if count === undefined}
	{@render children()}
{:else}
	<span class="counted">
		{@render children()}
		<span class="count" data-count data-count-badge>{count}</span>
	</span>
{/if}

<style>
/* A picture has no size of its own: it stops at the slot around it, badge or none. */
.counted { position: relative; display: inline-flex; flex: none; max-inline-size: 100%; }
/* With no art to sit on, it keeps the art's place. */
.counted:has(> .count:only-child) { inline-size: var(--pill-icon-size); block-size: var(--pill-icon-size); }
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
</style>
