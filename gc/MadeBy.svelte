<!-- Who made a thing and how long ago: their pill on the left, the time on the right edge, the same on every sheet,
  drawer and row. With `onMarks` and someone's edits on the pill, a tap on it goes to the History. -->
<script lang="ts">
import type { Snippet } from "svelte";
import IdentityPill, { type Identity } from "./IdentityPill.svelte";
import SharedPill from "./SharedPill.svelte";
import Icon from "./Icon.svelte";
import { ago } from "./ago";

const {
	who = null,
	editors = [],
	clobberBy = null,
	onMarks,
	shared = null,
	onShared,
	at = null,
	edited = false,
	children,
	trail,
}: {
	who?: Identity | null;
	/** Everyone who saved it again: one joined pen pill each. */
	editors?: readonly Identity[];
	/** Whose version beat yours: their joined pill wears the hammer. */
	clobberBy?: Identity | null;
	onMarks?: () => void;
	shared?: { n: number } | { via: string } | null;
	onShared?: () => void;
	/** ISO: when it was made. */
	at?: string | null;
	/** A pen before the time: changed since it was made. */
	edited?: boolean;
	/** After the pills: a chip, an area. */
	children?: Snippet;
	/** After the time, at the far right: the item's figure. */
	trail?: Snippet;
} = $props();
</script>

<div class="made-by" data-made-by>
	{#if who}
		{#if onMarks && (editors.length || clobberBy)}<button type="button" class="made-by-marks" data-marks onclick={(e) => (e.stopPropagation(), onMarks())}><IdentityPill {who} {editors} {clobberBy} /></button>
		{:else}<IdentityPill {who} {editors} {clobberBy} />{/if}
	{/if}
	{@render children?.()}
	{#if shared}<SharedPill {shared} onclick={onShared} />{/if}
	{#if at}<span class="made-by-at" data-when>{#if edited}<span data-edited><Icon name="pen" size={14} /></span>{/if}{ago(at)}</span>{/if}
	{#if trail}<span class="made-by-trail">{@render trail()}</span>{/if}
</div>

<style>
	.made-by {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 8px;
		min-height: 22px;
		font: 500 14px/1 var(--rt-font-meta);
		color: var(--rt-fg);
		white-space: nowrap;
	}
	.made-by :global(.id-pill) {
		height: auto;
		padding: 0 8px;
		font: 400 13px/17px var(--rt-font-display);
	}
	.made-by :global(.unit) {
		color: var(--rt-sage);
	}
	.made-by-marks {
		display: contents;
		cursor: pointer;
	}
	.made-by-at {
		display: flex;
		align-items: center;
		gap: 6px;
		margin-left: auto;
		color: var(--rust);
	}
	.made-by-trail {
		margin-left: auto;
	}
	.made-by-at + .made-by-trail {
		margin-left: 0;
	}
</style>
