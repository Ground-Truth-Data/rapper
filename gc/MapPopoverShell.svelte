<script lang="ts">
import type { Snippet } from "svelte";
import type { Attachment } from "svelte/attachments";
import { CARD_WIDTH, leaderLine, placePopover } from "./mapPopoverGeom";
import { readFloorY, readTopBarH } from "./mapKeepOut";

let {
	bbox,
	containerWidth,
	containerHeight,
	isPoint = false,
	cardWidth = CARD_WIDTH,
	fitContent = false,
	fill = false,
	attach,
	padding,
	scrollLocked = false,
	art,
	actions,
	dock,
	children,
}: {
	bbox: { minX: number; minY: number; maxX: number; maxY: number };
	containerWidth: number;
	containerHeight: number;
	isPoint?: boolean;
	cardWidth?: number;
	fitContent?: boolean;
	/** Takes all the room from its anchor to the floor. */
	fill?: boolean;
	/** The host hears the card's own events here. */
	attach?: Attachment<HTMLElement>;
	padding?: number;
	/** ⚠️ Must stay frozen during edit-spotlight or the focused row slides out from under the scrim. */
	scrollLocked?: boolean;
	/** The thing's own art, top left: an image, or an emoji pin's character. */
	art?: { src: string } | { emoji: string };
	/** Its buttons, top right. */
	actions?: Snippet;
	/** Across the whole map, touching the card's bottom edge; along the floor when the card is above its anchor. */
	dock?: Snippet;
	children: Snippet;
} = $props();

const TOP_RESERVE = 150;
const FLOOR_GAP = 8;
/** A picked pin pops this far over the dock's edge, onto the card under its bottom bronze line. */
const DOCK_GAP = 32;

let contentWidth = $state(0);
let cardHeight = $state(0);
let scale = $state(1);
let dockHeight = $state(0);
let el = $state<HTMLDivElement | null>(null);

// No map canvas (the v2preview page stages the shell alone) means no tab bar to clear.
function floorReserve(): number {
	const canvas = typeof document === "undefined" ? null : document.querySelector<HTMLElement>(".maplibregl-canvas");
	return canvas ? containerHeight - readFloorY(canvas) + FLOOR_GAP : FLOOR_GAP;
}

// Measured, not hardcoded: safe-area insets move the crow tile.
function crowExclusion(): { left: number; top: number; bottom: number } | null {
	if (typeof document === "undefined") return null;
	const crow = document.querySelector(".crow-slot") as HTMLElement | null;
	// The map's box, not the card's: el sits in the positioned lane, whose own left would move the crow with the card.
	const host = el?.parentElement?.offsetParent as HTMLElement | null;
	if (!crow || !host) return null;
	const cr = crow.getBoundingClientRect();
	const hr = host.getBoundingClientRect();
	if (!cr.width || !hr.width) return null;
	// Client rects are viewport px; the page is CSS-zoomed, so the card's own px are smaller by this ratio.
	const s = host.offsetWidth / hr.width;
	return { left: (cr.left - hr.left) * s, top: (cr.top - hr.top) * s, bottom: (cr.bottom - hr.top) * s };
}

// Read again as the map moves: the shovel can still be sliding in when the card opens.
const floor = $derived.by(() => {
	void bbox;
	return floorReserve();
});
const placement = $derived({
	bbox,
	containerWidth,
	containerHeight,
	isPoint,
	// Placed at its drawn (zoomed) width: squeezed at full size first, it lost width it could keep by sliding off the crow.
	cardWidth: cardWidth * scale,
	topReserve: TOP_RESERVE,
	topWall: readTopBarH() + FLOOR_GAP,
	bottomReserve: floor + (dock ? dockHeight + DOCK_GAP : 0),
	crow: crowExclusion(),
});
const bounds = $derived(placePopover(placement));
// offsetWidth is measured inside the zoomed card; placement uses the map's units.
const geom = $derived(fitContent && contentWidth ? placePopover({
	...placement,
	contentWidth: Math.min(contentWidth * scale, bounds.width),
}) : bounds);
// The card sits in a lane from the header to the floor, held at its anchor by a gap, and scrolls past geom.cardMax. A
// shape's gap gives way, so a card taller than its side slides over the shape; a pin's never does, so it never covers the pin.
const gap = $derived(geom.side === "below" ? geom.edge - geom.laneTop : geom.laneBottom - geom.edge);
const laneStyle = $derived(
	`left:${geom.left}px;top:${geom.laneTop}px;height:${geom.laneBottom - geom.laneTop}px;width:${bounds.width}px;--fmp-max:${fill ? geom.maxH / scale : geom.cardMax}px`,
);
const gapStyle = $derived(`flex:0 ${isPoint ? 0 : 1} ${gap}px`);

const dockPlace = $derived(geom.side === "below" ? `top:${geom.edge + cardHeight * scale}px` : `bottom:${floor}px`);

const leader = $derived(isPoint ? leaderLine(bbox, geom) : null);

// A gesture is owned by where it begins: one starting outside the popover makes the surface pointer-transparent for that gesture, so the tap lands on the map
$effect(() => {
	if (!el) return;
	const node = el;
	const cardScale = getComputedStyle(node).getPropertyValue("--popover-scale");
	scale = cardScale ? Number(cardScale) : 1;

	let passthrough = false;
	const pointers = new Set<number>();

	function setPassthrough(on: boolean) {
		if (passthrough === on) return;
		passthrough = on;
		node.style.pointerEvents = on ? "none" : "";
	}

	function onPointerDown(e: PointerEvent) {
		const inside = node.contains(e.target as Node);
		if (pointers.size === 0) setPassthrough(!inside);
		else if (!inside) setPassthrough(true);
		pointers.add(e.pointerId);
	}
	function onPointerEnd(e: PointerEvent) {
		pointers.delete(e.pointerId);
		if (pointers.size === 0) setPassthrough(false);
	}

	window.addEventListener("pointerdown", onPointerDown, true);
	window.addEventListener("pointerup", onPointerEnd, true);
	window.addEventListener("pointercancel", onPointerEnd, true);
	return () => {
		window.removeEventListener("pointerdown", onPointerDown, true);
		window.removeEventListener("pointerup", onPointerEnd, true);
		window.removeEventListener("pointercancel", onPointerEnd, true);
	};
});
</script>

{#if leader}
	<!-- Outside the surface so it never scrolls with content or eats taps. -->
	<svg
		class="rt-fmp-leader"
		width={containerWidth}
		height={containerHeight}
		viewBox="0 0 {containerWidth} {containerHeight}"
		aria-hidden="true"
	>
		<line x1={leader.x0} y1={leader.y0} x2={leader.x1} y2={leader.y1} />
	</svg>
{/if}
<div class="rt-fmp-lane" class:rt-fmp-lane--above={geom.side === "above"} style={laneStyle}>
	<div class="rt-fmp-gap" style={gapStyle}></div>
	<div
		class="rt-fmp rt-popover-surface"
		class:rt-fmp--locked={scrollLocked}
		class:rt-fmp--fit={fitContent}
		class:rt-fmp--fill={fill}
		class:rt-fmp--framed={!!art}
		style:padding={padding === undefined ? undefined : `${padding}px`}
		style:--fmp-under={dock && geom.side === "below" ? `${DOCK_GAP / scale}px` : undefined}
		bind:offsetWidth={contentWidth}
		bind:offsetHeight={cardHeight}
		bind:this={el}
		{@attach attach}
		role="dialog"
	>
		{#if art}
			<div class="rt-pop-hdr rt-fmp-hdr">
				{#if "src" in art}<img class="rt-fmp-art" src={art.src} alt="" />{:else}<span class="rt-fmp-art">{art.emoji}</span>{/if}
				<span class="rt-fmp-acts">{@render actions?.()}</span>
			</div>
			<div class="rt-fmp-body">{@render children()}</div>
		{:else}
			{@render children()}
		{/if}
	</div>
</div>
{#if dock}<div class="rt-fmp-dock" style={dockPlace} bind:offsetHeight={dockHeight}>{@render dock()}</div>{/if}

<style>
	@keyframes rt-fmp-in {
		from { opacity: 0; transform: scale(0.92); }
		to   { opacity: 1; transform: scale(1); }
	}

	/* ⚠️ No bigger dot at the pin end — it reads as another map pin. */
	.rt-fmp-leader {
		position: absolute;
		inset: 0;
		z-index: 17; /* just under the popover surface (18) */
		pointer-events: none;
		animation: rt-fmp-in 0.15s ease-out;
	}
	.rt-fmp-leader line {
		stroke: var(--rt-yellow, #ffd700);
		stroke-width: 2.5;
		stroke-linecap: round;
		stroke-dasharray: 0.1 7;
		opacity: 0.85;
	}

	.rt-fmp-lane {
		position: absolute;
		/* BELOW the mob drawer (z 22). */
		z-index: 18;
		display: flex;
		flex-direction: column;
		pointer-events: none;
	}
	.rt-fmp-dock {
		position: absolute;
		inset-inline: 4px;
		z-index: 18;
		animation: rt-fmp-in 0.15s ease-out;
	}
	.rt-fmp-lane--above {
		flex-direction: column-reverse;
	}
	:global(.map-popovers) .rt-fmp {
		--popover-scale: 0.8;
		zoom: var(--popover-scale);
	}
	.rt-fmp {
		--fmp-pad: 5px;
		--fmp-pad-block: 8px;
		--fmp-emoji: 28px;
		--fmp-thumb-r: 4px;
		--fmp-window-pad: 14px;
		--fmp-window-bg: #0b0b0b;
		--fmp-bronze: #b0835c;
		position: relative;
		padding: var(--fmp-pad-block) var(--fmp-pad) calc(var(--fmp-pad-block) + var(--fmp-under, 0px));
		flex: none;
		max-height: var(--fmp-max);
		pointer-events: auto;
		animation: rt-fmp-in 0.15s ease-out;
		overflow-y: auto;
		/* The deck fits the width; a sideways scrollbar here is always a phantom. */
		overflow-x: hidden;
		-webkit-overflow-scrolling: touch;
	}
	.rt-fmp--fill {
		height: var(--fmp-max);
	}
	.rt-fmp--fit {
		align-self: flex-start;
		box-sizing: border-box;
		width: max-content;
		max-width: 100%;
	}
	/* Every map popover's header row. The margin adds to the 5px side padding above so the last button sits as far from
	   the card's edge as from its neighbour. */
	:global(.rt-pop-hdr) {
		display: flex;
		align-items: center;
		gap: var(--rt-space-2);
		margin-right: calc(var(--rt-space-2) - 5px);
	}
	/* Framed: only what is under the header scrolls. */
	.rt-fmp--framed {
		display: flex;
		flex-direction: column;
		gap: var(--rt-space-2);
		overflow: hidden;
	}
	.rt-fmp-hdr {
		flex: none;
	}
	.rt-fmp-art {
		height: 36px;
		width: auto;
		object-fit: contain;
		font-size: var(--fmp-emoji);
		line-height: 36px;
	}
	.rt-fmp-acts {
		flex: none;
		display: flex;
		gap: var(--rt-space-2);
		margin-left: auto;
	}
	/* The window: thin bronze lines top and bottom, sunk in its shadow. It runs to the frame; the
	   sleeve it holds brings its own side padding. */
	.rt-fmp-body {
		--nest-surface: var(--fmp-window-bg);
		--nest-scroll-padding: var(--fmp-window-pad);
		--nest-scroll-edge: var(--fmp-window-pad);
		margin-inline: calc(-1 * var(--fmp-pad));
		padding: var(--fmp-window-pad) 0 0;
		/* The sleeve's own padding is the gap under its last row; the dotted line runs through it to the bronze one. */
		--nest-tail: var(--sleeve-inset);
		scroll-padding-block-start: var(--fmp-window-pad);
		border-block: 1.5px solid var(--fmp-bronze);
		background: var(--fmp-window-bg);
		box-shadow:
			inset 0 10px 14px -8px rgba(0, 0, 0, 0.9),
			inset 0 -10px 14px -8px rgba(0, 0, 0, 0.9);
		flex: 1 1 auto;
		min-height: 0;
		display: flex;
		flex-direction: column;
		gap: var(--rt-space-2);
		overflow-y: auto;
		overflow-x: hidden;
		overscroll-behavior: contain;
	}
	.rt-fmp--locked {
		/* BOTH axes: overflow-y:hidden alone promotes overflow-x to auto — a phantom sideways scrollbar. */
		overflow: hidden;
	}
	.rt-fmp::-webkit-scrollbar {
		width: 8px;
	}
	.rt-fmp::-webkit-scrollbar-track {
		margin: var(--rt-radius-sm) 0;
	}
	.rt-fmp::-webkit-scrollbar-thumb {
		background: var(--rt-border-active);
		border-radius: var(--fmp-thumb-r);
	}

	/* The focused description expands and must float over the map, unclipped. */
	.rt-fmp:has(:global(.rt-fd__desc:focus)),
	.rt-fmp:has(:global(.rt-fd__desc:focus)) .rt-fmp-body {
		overflow: visible;
	}
</style>
