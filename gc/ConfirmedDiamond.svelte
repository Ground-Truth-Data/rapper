<script lang="ts">
import { m } from "$parent/src/lib/paraglide/messages";
import iceBlue from "./assets/diamond_iceBlue_tilt.webp";
import darkRose from "./assets/diamond_darkRose_tilt.webp";
import vert from "./assets/diamond_lightRose_vert.webp";
import grey from "./assets/diamond_grey.webp";

const ART = { iceBlue, darkRose, grey, vert };

/** The one location mark. Ice blue: there. Dark rose: somewhere else. Grey: a delivery no longer out there, planted or
 *  removed. `vert`: the 704 report's. `size` in px. */
let { art, size }: { art: keyof typeof ART; size: number } = $props();
</script>

<img class="gc-dia" src={ART[art]} style:height="{size}px" alt={art === "grey" ? m.gc_delivery_done() : m.gc_location_confirmed()} />

<style>
.gc-dia {
	display: inline-block;
	flex: none;
	width: auto;
	margin-left: 3px;
	vertical-align: middle;
	align-self: center;
}
</style>
