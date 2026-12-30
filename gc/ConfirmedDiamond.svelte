<script lang="ts">
import { m } from "$parent/src/lib/paraglide/messages";
import darkTilt from "./assets/diamond_darkRose_tilt.webp";
import darkVert from "./assets/diamond_darkRose_vert.webp";
import lightTilt from "./assets/diamond_lightRose_tilt.webp";
import lightVert from "./assets/diamond_lightRose_vert.webp";
import grey from "./assets/diamond_grey.webp";
import red from "./assets/diamond_red.webp";

const ART = { light: { tilt: lightTilt, vert: lightVert }, dark: { tilt: darkTilt, vert: darkVert } };

/** The one "location confirmed" mark. `muted`: a delivery no longer out
 *  there — planted or removed, the grey outline. `far`: swiped but not where it should be, the red outline.
 *  `fill`: the art's shape in that colour instead. `size` in px, else three-quarters of the text. */
let {
	muted = false,
	far = false,
	fill,
	size,
	art = "tilt",
	tone = "light",
}: { muted?: boolean; far?: boolean; fill?: string; size?: number; art?: "tilt" | "vert"; tone?: "light" | "dark" } = $props();
</script>

{#if far || muted}
	<img class="gc-dia" class:muted src={far ? red : grey} style:height={size ? `${size}px` : null} alt={muted ? m.gc_delivery_done() : m.gc_location_confirmed()} />
{:else if fill}
	<span
		class="gc-dia painted"
		role="img"
		style:background={fill}
		style:mask-image="url({ART[tone][art]})"
		style:width={size ? `${size}px` : null}
		style:height={size ? `${art === "vert" ? size * 0.7 : size}px` : null}
		aria-label={m.gc_location_confirmed()}
	></span>
{:else}
	<img class="gc-dia" src={ART[tone][art]} style:height={size ? `${size}px` : null} alt={m.gc_location_confirmed()} />
{/if}

<style>
.gc-dia {
	display: inline-block;
	flex: none;
	width: 0.75em;
	height: 0.75em;
	margin-left: 3px;
	vertical-align: middle;
	align-self: center;
}
img.gc-dia {
	width: auto;
}
/* The art's shape filled with a colour; a recolour filter can't land on a token. The upright art is square with a clear
   band above and below it, which `cover` leaves out. */
.painted {
	mask-size: cover;
	mask-repeat: no-repeat;
	mask-position: center;
}
</style>
