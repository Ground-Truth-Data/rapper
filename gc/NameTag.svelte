<!--
  NameTag — a title as every sheet and popover draws it: the item's icon, then
  the name alone in the steel plaque, then the meta line beneath both, OUTSIDE
  the plaque: the owner's pill on the left, how long ago on the right, then the figure. The plaque is the tap target for renaming; the
  age and the owner are facts about the row, not part of its name.

  It WRITES NOTHING. `onclick` opens the caller's drawer; the caller owns the
  store write.

  An empty name renders as its placeholder (a dash unless the caller names the
  slot), grey, not as nothing: it reads as an empty slot and asks to be filled.

  WHITE, not gold. Gold means "this is the commit"; a name is not a commit.

  A long NAME steps down one size, then wraps; it is never cut.
-->
<script lang="ts">
import type { Snippet } from "svelte";
import IdentityPill, { type Identity } from "$gc/IdentityPill.svelte";
import SharedPill from "$gc/SharedPill.svelte";
import Icon from "$gc/Icon.svelte";
import Plaque from "./Plaque.svelte";
import { ago } from "./ago";
import { setNestDepth } from "./NestPill.svelte";

const {
	art,
	name = "",
	at = null,
	placeholder = "—",
	who,
	editors = [],
	clobberBy = null,
	onMarks,
	chip,
	shared = null,
	onShared,
	trail,
	onclick,
	empty = false,
	caret = false,
	dataPlaque,
	ariaLabel,
	ring = false,
	plain = false,
	children,
}: {
	/** A white ring around the plaque: the name heads everything nested under it. */
	ring?: boolean;
	/** The ring alone, no steel inside: a read-only drawer's title. */
	plain?: boolean;
	/** Hung under the name on a dashed line, after the meta line: the sheet's pills. */
	children?: Snippet;
	/** The item's icon, outside the plaque on its left, about the plaque's height. */
	art?: Snippet;
	name?: string;
	/** When the row was made, ISO: the foot reads how long ago. */
	at?: string | null;
	/** Stands in for an absent label — a dash, so the slot asks to be filled. */
	placeholder?: string;
	/** The owner: who made or sent it. Read-only, first on the meta line. */
	who?: Identity | null;
	/** Everyone who saved it again: one joined pen pill each. */
	editors?: readonly Identity[];
	/** Whose version beat yours: their joined pill wears the hammer. */
	clobberBy?: Identity | null;
	/** A tap on the pills: the sheet scrolls to its History. */
	onMarks?: () => void;
	/** Sits after the owner: the survey's shovel and planters. */
	chip?: Snippet;
	/** Shared by link, as the inbox row shows it: right of the owner. */
	shared?: { n: number } | { via: string } | null;
	onShared?: () => void;
	/** Pushed to the far right of the meta line: the item's figure (trees, length, area). */
	trail?: Snippet;
	onclick?: (e: MouseEvent) => void;
	empty?: boolean;
	caret?: boolean;
	dataPlaque?: string;
	ariaLabel?: string;
} = $props();

// The nest's line is white, the list's first depth: the pills hung on it are the next, gold.
setNestDepth(2);

const label = $derived(name.trim());

// One step, not a slide: a name that won't fit on one line drops a size and wraps from there.
function fit(el: HTMLElement, _label: string) {
	const run = () => {
		el.style.whiteSpace = "nowrap";
		el.style.fontSize = "";
		const over = el.scrollWidth > el.clientWidth;
		el.style.whiteSpace = "";
		el.style.fontSize = over ? "20px" : "";
	};
	run();
	void document.fonts.ready.then(run);
	// The update lands before the new text does.
	return { update: () => requestAnimationFrame(run) };
}
</script>

<div class="name-tag">
	<div class="name-tag-row" class:name-tag-ring={ring || plain} class:name-tag-plain={plain}>
	{#if art}<span class="name-tag-art">{@render art()}</span>{/if}
	<Plaque class="plaque--name-tag" {onclick} {empty} {caret} {dataPlaque} {ariaLabel}>
		{#if label}
			<span class="name-tag-label" use:fit={label}>{label}</span>
		{:else if placeholder}
			<span class="name-tag-label placeholder-text" data-placeholder>{placeholder}</span>
		{/if}
		{#if onclick && !caret}<span class="name-tag-pen"><Icon name="pen" size={20} /></span>{/if}
	</Plaque>
	</div>
	{#if children}
		<div class="name-tag-nest">{@render foot()}{@render children()}</div>
	{:else}{@render foot()}{/if}
</div>

{#snippet foot()}
	{#if at || who || chip || shared || trail}
		<div class="name-tag-foot">
			{#if who}
				{#if onMarks && (editors.length || clobberBy)}<button type="button" class="name-tag-marks" onclick={(e) => (e.stopPropagation(), onMarks())}><IdentityPill {who} {editors} {clobberBy} /></button>
				{:else}<IdentityPill {who} {editors} {clobberBy} />{/if}
			{/if}
			{#if chip}{@render chip()}{/if}
			{#if shared}<SharedPill {shared} onclick={onShared} />{/if}
			{#if at}<span class="name-tag-age">{ago(at)}</span>{/if}
			{#if trail}<span class="name-tag-figure">{@render trail()}</span>{/if}
		</div>
	{/if}
{/snippet}

<style>
	.name-tag {
		flex: 1;
		min-width: 0;
		width: 100%;
	}

	.name-tag-label {
		max-width: 100%;
		font-family: var(--rt-font-display), sans-serif;
		font-size: 26px;
		line-height: 1;
		color: #fff;
		text-align: left;
		overflow-wrap: anywhere;
		text-shadow: 0 1px 0 #000, 0 2px 2px #000;
	}

	.name-tag-pen {
		flex: none;
		display: flex;
		margin-left: auto;
		padding-left: 8px;
		color: #cfcfcf;
	}

	.name-tag-marks {
		display: contents;
		cursor: pointer;
	}
	.name-tag-row {
		display: flex;
		align-items: center;
		gap: 8px;
	}
	.name-tag-row > :global(.plaque-trigger) {
		flex: 1;
		min-width: 0;
	}
	/* The block boards' capsule round the plaque. */
	.name-tag-ring {
		padding: 5px 5px 5px 8px;
		border: 1.5px solid var(--rt-fg);
		border-radius: var(--rt-r);
	}
	.name-tag-ring :global(.plaque--name-tag) {
		border-radius: calc(var(--rt-r) - 6.5px);
	}
	.name-tag-plain :global(.plaque--name-tag) {
		background: none;
		box-shadow: none;
	}
	.name-tag-plain .name-tag-pen {
		display: none;
	}
	.name-tag-nest {
		display: flex;
		flex-direction: column;
		gap: 7px;
		margin-left: 16px;
		padding: 8px 0 4px 10px;
		border-left: 1.5px dashed color-mix(in srgb, var(--rt-fg) 70%, transparent);
	}
	/* A drawer's nests step 18px, the line, then 10px: wider than the inbox tree's. */
	.name-tag-nest :global(.ng) {
		--ng-m: 18px;
		--ng-p: 11.5px;
	}
	.name-tag-nest > .name-tag-foot {
		margin-top: 0;
		min-height: 22px;
	}
	/* Under a drawer's name the owner wears the display face, a size up from a list row's. */
	.name-tag-nest > .name-tag-foot :global(.id-pill) {
		height: 19px;
		padding: 0 8px;
		font-family: var(--rt-font-display);
		font-size: 13px;
		font-weight: 400;
		line-height: 16px;
	}
	.name-tag-art {
		flex: none;
		display: flex;
		align-items: center;
	}
	.name-tag-art :global(:is(img, svg)) {
		width: auto;
		height: 36px;
		max-width: 40px;
		object-fit: contain;
	}
	/* Numbers white, joiners and units (`.unit`) sage. */
	.name-tag-foot {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 8px;
		min-height: 22px;
		margin-top: 10px;
		font-family: var(--rt-font-meta);
		font-size: 14px;
		font-weight: 500;
		line-height: 1;
		color: var(--rt-fg);
		white-space: nowrap;
	}
	.name-tag-age {
		margin-left: auto;
		color: var(--rust);
	}
	.name-tag-foot :global(.id-pill) {
		height: auto;
		padding: 0 8px;
		font: 400 13px/17px var(--rt-font-display);
	}
	.name-tag-figure {
		margin-left: auto;
	}
	.name-tag-age + .name-tag-figure {
		margin-left: 0;
	}
	.name-tag-foot :global(.unit) {
		color: var(--rt-sage);
	}
</style>
