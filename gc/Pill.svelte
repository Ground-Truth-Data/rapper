<style>
:global {
[data-pill-frame] {
	/* Chris: pill spacing */
	--pill-title-left: 2.6em;
	--pill-title-gap: .25em;
	--pill-chevron-left: .25em;
	--pill-glyph-left: 0em;
	--pill-glyph-off-title-left: 1em;
	--pill-title-right: 1em;
	--pill-second-row-gap: .35em;
	--pill-chevron-size: 30px;
	/* The drawer chevron paints 14 viewBox units plus its 3-unit stroke. */
	--pill-chevron-ink-height: calc(var(--pill-chevron-size) * 17 / 24);
	--pill-corner-chevron-gap: .16em;
	--pill-icon-size: 34px;
	--pill-badge-offset: 3.15em;
	--pill-corner-radius: 16px;
	--pill-placard-gap: 1em;

	--pill-leading-space: .75em;
	--pill-glyph-start: calc(var(--pill-leading-space) + var(--pill-glyph-left));
	--pill-badge-right-edge: calc(var(--pill-leading-space) + var(--pill-badge-offset));
	--pill-content-min: 2em;
	--pill-standard-title-left: max(var(--pill-title-left), calc(max(var(--pill-glyph-start) + var(--pill-icon-size), var(--pill-badge-right-edge)) + var(--pill-title-gap)));
	--pill-active-title-left: var(--pill-standard-title-left);
	--pill-active-placard-gap: var(--pill-placard-gap);
	--mvc-pill-meta-size: .75rem;
	--mvc-pill-time-top: .15em;
	--mvc-pill-badge-drop: .15em;
	--mvc-pill-time-drop: .5em;

	--pill-glow-mix: 21%;
	--pill-active-chevron-left: var(--pill-chevron-left);
	--pill-tick-w: 1px;
	--pill-tick-h: .25em;
	--pill-tick-alpha: .22;
	--pill-fold-ink: #ffffff;
	--pill-chev-margin: 0 -6px 0 -5px;
	--pill-icon: calc(var(--pill-icon-size) * 27 / 34);
	--pill-icon-title: var(--pill-icon-size);
	--pill-icon-round: 1.3;
	--pill-corner-top: 6px;
	--pill-corner-right: 10px;
	--pill-corner-ink: var(--c);
	--pill-corner-weight: 500;
	--pill-corner-size: 12px;
	--pill-corner-family: var(--rt-font-meta);
	--pill-stack-gap: 8px;
	--pill-meta-gap: 6px;
	--pill-shape-inset: 5px;
	--pill-shape-maxw: 64px;
	--pill-stack-lh: 1.15;

	--steel-art-w: 38px;
	--steel-art-h: 34px;
	--steel-word-size: 19px;
	--steel-detail-size: 16px;
	--steel-word-overhang: 0.2em;
	--placard-h: 40px;
	--placard-min-w: 9.5rem;
	--placard-margin: 6px;
	--placard-pad: 12px;
	--placard-r: 8px;
	--placard-size: 21.4px;
	--placard-tree-w: 0.55em;
	--placard-tree-h: 0.78em;
	--placard-bg: var(--rt-btn-neutral-bg);
	--placard-shadow: 0 2px 0 #111, 0 3px 8px rgb(0 0 0 / 0.5), inset 0 1px 0 rgb(255 255 255 / 0.12);
	--placard-ink-shadow: none;
	--carousel-plac-h: 34px;
	--carousel-plac-minw: 49px;
	--carousel-plac-pad: 7px;
	--carousel-plac-fs: 0.8rem;
	--carousel-art: 22px;
	--carousel-art-gap: 5px;
	--pill-z: 1;
	--pill-z-pressed: 2;
	--tile-art: clamp(40px, 14cqh, 92px);
	--tile-gap: clamp(5px, 2cqh, 10px);
	--tile-spacing: 0.06em
}

:is(.inbox, .rt-side:has(.inbox-head), .rt-fmp) :where([data-pill-frame])[data-mvc-pill] {
	--pill-scale: 0.9;
}
:where([data-pill-frame])[data-mvc-pill] {
	--display: flex;
	--maxw: none;
	--minw: 0px;
	--w: 100%;
	--justify: flex-start;
	--r: var(--pill-corner-radius);
	--bw: 1.5px;
	--gap: 9px;
	--pad-t: 0px;
	--pad-r: 12px;
	--pad-b: 0px;
	--pad-l: 12px;
	--weight: 400;
	--fs: 20px;
	--family: var(--rt-font-display);
	--case: none;
	--spacing: normal;
	--lh: normal;
}
:where([data-pill-frame]) .mvc-title-line {
	display: block;
	inline-size: 100%;
	min-inline-size: 0;
	box-sizing: border-box;
	overflow: hidden;
	white-space: nowrap;
	text-overflow: ellipsis;
}
:where([data-pill-frame]) .mvc-title-line[data-title-fit] {
	font-size: 85%;
}
:where([data-pill-frame])[data-mvc-pill="1"] { --h: 54px; --pad-t: 10px; --pad-b: 10px; }
:where([data-pill-frame])[data-mvc-pill="2"] { --h: 48px; --pad-t: 10px; --pad-b: 10px; }
:where([data-pill-frame])[data-mvc-pill="3"] { --h: 42px; --pad-t: 10px; --pad-b: 10px; }
:where([data-pill-frame])[data-mvc-pill="title"] { --h: 62px; --pad-t: 10px; --pad-b: 10px; }
:where([data-pill-frame])[data-mvc-pill="compact"] {
	--h: calc(1lh + 6px);
	--r: 999px;
	--pad-t: 3px;
	--pad-b: 3px;
	--pad-l: 10px;
	--pad-r: 10px;
}
:where([data-pill-frame])[data-mvc-pill="steel"] { --h: 0px; --gap: 10px; --pad-r: 6px; --fs: 21px; }
:where([data-pill-frame])[data-mvc-pill="filter"] { --h: 42px; --w: auto; --r: 14px; --bw: 1px; --gap: 4px; --pad-t: 2px; --pad-r: 10px; --pad-b: 2px; --pad-l: 7px; --weight: 700; --fs: 0.85rem; --case: uppercase; --lh: 1.15; }
:where([data-pill-frame])[data-mvc-pill="filtericon"] { --h: 42px; --minw: 42px; --w: auto; --justify: center; --r: 14px; --bw: 1px; --gap: 4px; --pad-t: 2px; --pad-r: 7px; --pad-b: 2px; --pad-l: 7px; }
:where([data-pill-frame])[data-mvc-pill="info"] { --h: 34px; --justify: space-around; --gap: 12px; --pad-t: 4px; --pad-b: 4px; --fs: 16px; }
:where([data-pill-frame])[data-mvc-pill="carousel"] { --h: 0px; --gap: 0px; --pad-r: 0px; --pad-l: 0px; }
:where([data-pill-frame])[data-mvc-pill="tile"] { --h: 0px; --w: auto; --justify: center; --r: 16px; --pad-t: 8px; --pad-r: 8px; --pad-b: 8px; --pad-l: 8px; --fs: clamp(17px, 4cqh, 22px); --case: uppercase; --spacing: var(--tile-spacing); }
:where([data-pill-frame]).pill.square { --pad-l: 0px; --pad-r: 0px; }
[data-mvc-bubble] {
	position: fixed;
	z-index: 30;
	transform: translate(-50%, calc(-100% - 10px));
	display: flex;
	align-items: center;
	gap: 8px;
	padding: 6px 12px;
	border: 1.5px solid var(--c);
	border-radius: var(--rt-r);
	background: var(--rt-bg);
	color: var(--c);
	font: 700 0.9rem var(--rt-font-display);
	text-transform: uppercase;
	white-space: nowrap;
	pointer-events: none;
}
[data-mvc-bubble]::after {
	content: "";
	position: absolute;
	inset: 100% auto auto 50%;
	translate: -50% -1px;
	border: 7px solid transparent;
	border-top-color: var(--c);
}
:where([data-pill-frame])[data-mvc-pill] .badge {
	position: absolute;
	inset: -4px auto auto -4px;
	display: grid;
	place-items: center;
	min-inline-size: 18px;
	block-size: 18px;
	border-radius: 9px;
	background: var(--pill-corner-ink);
	color: #1c0d04;
	font-size: 12px;
}

:is(.inbox, .rt-side:has(.inbox-head), .rt-fmp) :where([data-pill-frame]).np {
    --pill-scale: 0.9;
}
/* Export mode: the list makes room for the tick column (NestGroup), and each tick reaches back past its pill's
   indent to that column, centred on its own row. */
:where([data-pill-frame]:is(.np,.pill)) .np-tick {
    position: absolute;
    top: 0;
    bottom: 0;
    left: calc(-1 * (var(--tick-w) + var(--np-in) * var(--ng-step)));
    width: var(--tick-w);
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0;
    padding: 0 4px 0 0;
    border: 0;
    background: none;
    color: inherit;
    cursor: pointer;
}
/* Both layers share the one grid cell pair, so the content sets the pill's height and the buttons fill it. */
:where([data-pill-frame]).np {
    position: relative;
    isolation: isolate;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    box-sizing: border-box;
    width: 100%;
    --r: var(--pill-corner-radius);
    --bw: 1.5px;
    --pill-legacy-placard-gap: calc(5px * var(--pill-scale, 1));
    --pill-inner-inset: calc(var(--pill-legacy-placard-gap) + var(--bw));
    min-height: calc(var(--h) * var(--pill-scale, 1));
    border: var(--bw) solid var(--c);
    border-radius: var(--r);
    background: linear-gradient(180deg, color-mix(in srgb, var(--c) 30%, #000), #1c1c1c);
    color: var(--rt-fg);
    font-family: var(--rt-font-display);
    font-size: calc(20px * var(--pill-scale, 1));
}
:where([data-pill-frame]).np--small {
    font-size: calc(17px * var(--pill-scale, 1));
}
:where([data-pill-frame]).np--detail {
    font-size: calc(18px * var(--pill-scale, 1));
}
:where([data-pill-frame]).np--dotted {
    border-style: dotted;
}
:where([data-pill-frame]).np--dotted.np--detail {
    min-height: calc(36px * var(--pill-scale, 1));
}
:where([data-pill-frame]).np--stack {
    min-height: calc(62px * var(--pill-scale, 1));
}
/* Board "B · sunken": the live pills stand up from the drawer, the past is pressed into it. */
:where([data-pill-frame]).np--sunken {
    --bw: 1px;
    border-color: color-mix(in srgb, var(--c) 20%, transparent);
    background: linear-gradient(180deg, color-mix(in srgb, color-mix(in srgb, var(--c) 30%, #000) 45%, #121212), #121212);
    box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.7), inset 0 -1px 0 rgba(255, 255, 255, 0.03);
}
:where([data-pill-frame]).np--steel {
    min-height: calc(52px * var(--pill-scale, 1));
    background: linear-gradient(180deg, #2f2f2f 0%, #262626 100%);
    font-size: calc(21px * var(--pill-scale, 1));
}
:where([data-pill-frame]).np--steel .np-label {
    color: var(--c);
}
:where([data-pill-frame]).np--steel :where(button) {
    margin: 0;
    border: 0;
    font: inherit;
    color: inherit;
    cursor: pointer;
}
/* The raised steel button a steel pill's value sits on. */
:where([data-pill-frame]).np .np-plac {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 3px;
    box-sizing: border-box;
    min-width: 120px;
    height: calc(42px * var(--pill-scale, 1));
    margin: var(--pill-legacy-placard-gap) 0;
    padding: 0 calc(14px * var(--pill-scale, 1));
    border-radius: max(0px, calc(var(--r) - var(--pill-inner-inset)));
    background: var(--rt-btn-neutral-bg);
    box-shadow: 0 2px 0 #111, 0 3px 8px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.12);
    color: #fff;
    font-size: calc(24px * var(--pill-scale, 1));
    text-shadow: 0 1px 0 #000, 0 2px 2px #000;
    white-space: nowrap;
}
/* A count is as wide as its block's others, wider only for a longer number (mobile.css .rt-count), with the same
   inset, so every tree in a block stands on one line. */
:where([data-pill-frame]).np .np-plac.rt-count {
    min-width: var(--rt-count-w);
    padding-inline: calc(12px * var(--pill-scale, 1));
}
/* Every board's steel draws its tree at 0.78em, smaller than a list row's; TreeCount's hero keeps its own fixed tree. */
:where([data-pill-frame]).np .np-plac .tg:not(.hero > .tg) {
    width: 0.55em;
    height: 0.78em;
}
:where([data-pill-frame]:is(.np,.pill)) .np-btn {
    grid-row: 1;
    z-index: 0;
    margin: 0;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
}
/* Each half glows on its own: round on the pill's outer side, straight at the middle. */
:where([data-pill-frame]:is(.np,.pill)) .np-main {
    grid-column: 1;
    border-radius: max(0px, calc(var(--r) - var(--bw))) 0 0 max(0px, calc(var(--r) - var(--bw)));
}
:where([data-pill-frame]:is(.np,.pill)) .np-side {
    grid-column: 2;
    border-radius: 0 max(0px, calc(var(--r) - var(--bw))) max(0px, calc(var(--r) - var(--bw))) 0;
}
:where([data-pill-frame]:is(.np,.pill)) .np-btn:enabled:is(:active, :focus-visible) {
    background: color-mix(in srgb, var(--rust) 28%, transparent);
}
/* The theme squeezes every pressed button; a half that shrank slid its edge off a finger beside the seam, and the
   release fell on the pill, so the tap did nothing. */
:where([data-pill-frame]:is(.np,.pill)) .np-btn:active {
    transform: none;
    filter: none;
}
@media (hover: hover) {
    :where([data-pill-frame]:is(.np,.pill)) .np-btn:enabled:hover {
        background: color-mix(in srgb, var(--rust) 28%, transparent);
    }
}
/* Selection paint stays inside the pill; the export checkbox stays in the outer rail. */
:where([data-pill-frame]).np--glow {
    --r: 20px;
    --bw: 2px;
}
:where([data-pill-frame]).np--glow:not(.np--tick) {
    overflow: hidden;
}
:where([data-pill-frame]).np--glow > .np-btn {
    transition: background 120ms;
}
:where([data-pill-frame]).np--glow > .np-btn:disabled {
    cursor: default;
}
:where([data-pill-frame]).np--glow > .np-btn:enabled:is(:active, :focus-visible) {
    background: color-mix(in srgb, var(--c) 35%, #000);
}
@media (hover: hover) {
    :where([data-pill-frame]).np--glow > .np-btn:enabled:hover {
        background: color-mix(in srgb, var(--c) 35%, #000);
    }
}
:where([data-pill-frame]).np--glow::before {
    content: "";
    position: absolute;
    z-index: 0;
    top: 0;
    bottom: 0;
    left: calc(50% - .5px);
    width: 1px;
    background: linear-gradient(#ffffff40, #ffffff40) top / 1px 6px no-repeat,
        linear-gradient(#ffffff40, #ffffff40) bottom / 1px 6px no-repeat;
    pointer-events: none;
}
:where([data-pill-frame]).np--steel > .np-content {
    pointer-events: auto;
}
/* A folding steel pill: its chevron, art and word let a tap through to the left half under them. */
:where([data-pill-frame]).np--steel.np--live-main > .np-content {
    pointer-events: none;
}
:where([data-pill-frame]).np--steel.np--live-main > .np-content > .np-tail {
    pointer-events: auto;
}
:where([data-pill-frame]:is(.np,.pill)) .np-content {
    grid-row: 1;
    z-index: 1;
    grid-column: 1 / -1;
    min-width: 0;
    display: flex;
    pointer-events: none;
}
/* fitCount: the word and its count past both floors. The count takes a second line, ending on the right edge; both
   lines are the count's height, so the glyph sits on line 1 as it does on a one-line pill. */
:where([data-pill-frame]).np[data-stacked] > .np-content {
    display: grid;
    grid-auto-rows: 1fr;
}
:where([data-pill-frame]).np[data-stacked] > .np-content > .np-tail {
    justify-self: end;
}
/* The content's `none` is inherited: without this a button drawn in it is skipped, and the half under it, live or
   dead, takes the tap. */
:where([data-pill-frame]:is(.np,.pill)) .np-ctl,
:where([data-pill-frame]:is(.np,.pill)) .np-content :is(button, a[href], [role="button"]) {
    pointer-events: auto;
}
:where([data-pill-frame]:is(.np,.pill)) .np-face {
    flex: 1 1 auto;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 0 calc(12px * var(--pill-scale, 1));
}
:where([data-pill-frame]:is(.np,.pill)) .np-face:has(+ :is(.np-tail, .np-ctl)) {
    padding-right: 0;
}
/* Values, then the corner, ">" and foot: 9px from the label and from each other. */
:where([data-pill-frame]:is(.np,.pill)) .np-tail {
    flex: none;
    display: flex;
    align-items: center;
    gap: 9px;
    padding-left: calc(9px * var(--pill-scale, 1));
}
:where([data-pill-frame]:is(.np,.pill)) .np-tail:not(:has(> .np-end), :has(+ .np-ctl)) {
    padding-right: calc(12px * var(--pill-scale, 1));
}
:where([data-pill-frame]:is(.np,.pill)) .np-ctl {
    flex: none;
    display: flex;
    align-items: center;
    padding: 0 calc(12px * var(--pill-scale, 1)) 0 calc(9px * var(--pill-scale, 1));
}
/* Corner above, chevron dead centre, foot below: the corner has no width of its own, so a long one hangs left
   over the pill instead of narrowing its lines. */
:where([data-pill-frame]:is(.np,.pill)) .np-end {
    flex: none;
    align-self: stretch;
    display: grid;
    grid-template-rows: 1fr auto 1fr;
    justify-items: end;
    padding-right: calc(12px * var(--pill-scale, 1));
}
:where([data-pill-frame]:is(.np,.pill)) .np-corner {
    align-self: start;
    width: 0;
    margin: 5px -6px 0 0;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 2px;
    line-height: 1;
    white-space: nowrap;
}
:where([data-pill-frame]:is(.np,.pill)) .np-foot {
    grid-row: 3;
    align-self: end;
    margin: 0 -6px 5px 0;
}
:where([data-pill-frame]:is(.np,.pill)) .np-chev {
    flex: none;
    display: flex;
    color: var(--c);
}
:where([data-pill-frame]:is(.np,.pill)) .np-fold {
    width: 30px;
    margin: 0 -6px 0 -5px;
}
:where([data-pill-frame]:is(.np,.pill)) .np-go {
    grid-row: 2;
    margin: -5px -7px -5px -6px;
}
:where([data-pill-frame]:is(.np,.pill)) .np-label {
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
}
:where([data-pill-frame]:is(.np,.pill)) .np-lead {
    flex: none;
    display: flex;
    align-items: center;
    gap: 9px;
}
:where([data-pill-frame]:is(.np,.pill)) .np-lead:empty {
    display: none;
}
/* A glyph and a plain word, nothing else: the word sits centred across the pill, as on boards D, J and N.
   Both sides keep their content and share what is left evenly; when it is tight the word gives way. A host that
   sets the word at the left (board V's block drawer) sets --np-lone-cols to `max-content minmax(0, 1fr) max-content`. */
:where([data-pill-frame]:is(.np,.pill)) .np-content:has(> .np-face > .np-label--alone):not(:has(> .np-face > .np-label--alone > *)) {
    display: grid;
    grid-template-columns: var(--np-lone-cols, minmax(max-content, 1fr) minmax(0, max-content) minmax(max-content, 1fr));
    align-items: center;
    padding: 0 calc(12px * var(--pill-scale, 1));
}
/* One action: the word sits centred over the half that does it, the idle half an empty track that gives way first
   when the word needs the room. Placed from the end on the right, so a host's three columns still fit. The glyph
   stays at the pill's left, as on every pill. */
:where([data-pill-frame]).np--live-main > .np-content:has(> .np-face > .np-label--alone):not(:has(> .np-face > .np-label--alone > *)) {
    grid-template-columns: var(--np-lone-cols, minmax(max-content, 1fr) max-content minmax(max-content, 1fr) minmax(0, calc(50% + 12px)));
}
:where([data-pill-frame]).np--live-side > .np-content:has(> .np-face > .np-label--alone):not(:has(> .np-face > .np-label--alone > *)) {
    grid-template-columns: var(--np-lone-cols, minmax(0, calc(50% + 12px)) minmax(max-content, 1fr) max-content minmax(max-content, 1fr));
    justify-content: end;
}
:where([data-pill-frame]).np--live-side .np-lead {
    grid-column: 1;
    justify-self: start;
}
:where([data-pill-frame]).np--live-side .np-label--alone:not(:has(*)) {
    grid-column: -3 / -2;
}
:where([data-pill-frame]).np--live-side > .np-content:has(> .np-face > .np-label--alone):not(:has(> .np-face > .np-label--alone > *)) .np-end {
    grid-column: -2 / -1;
}
:where([data-pill-frame]:is(.np,.pill)) .np-content:has(> .np-face > .np-label--alone):not(:has(> .np-face > .np-label--alone > *)) .np-lead {
    margin-right: 9px;
}
:where([data-pill-frame]:is(.np,.pill)) .np-content:has(> .np-face > .np-label--alone):not(:has(> .np-face > .np-label--alone > *)) > :is(.np-face, .np-tail) {
    display: contents;
}
:where([data-pill-frame]:is(.np,.pill)) .np-label--alone:not(:has(*)) {
    grid-column: 2;
    text-align: center;
}
:where([data-pill-frame]:is(.np,.pill)) .np-content:has(> .np-face > .np-label--alone):not(:has(> .np-face > .np-label--alone > *)) .np-end {
    grid-column: 3;
    justify-self: end;
    margin-left: 9px;
    padding-right: 0;
}
:where([data-pill-frame]).np--detail .np-label {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--rt-yellow);
    font: 500 calc(13px * var(--pill-scale, 1)) var(--rt-font-meta);
}
:where([data-pill-frame]).np--dotted .np-label {
    color: var(--rt-fg-muted);
}
:where([data-pill-frame]).np--stack .np-face {
    padding-block: calc(10px * var(--pill-scale, 1));
}
:where([data-pill-frame]).np--stack .np-label {
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow: visible;
    white-space: normal;
    line-height: 1.15;
}
/* A chip on its own line keeps its own width. */
:where([data-pill-frame]).np--stack .np-label > .id-pill,
:where([data-pill-frame]).np--stack .np-label > .id-mark {
    align-self: flex-start;
}
:where([data-pill-frame]).np .nest-line {
    max-width: 100%;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
}
:where([data-pill-frame]).np .nest-line.nest-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 2px 4px;
    overflow: visible;
    white-space: normal;
    overflow-wrap: anywhere;
}
:where([data-pill-frame]).np .nest-line.nest-meta > * {
    flex: none;
    max-width: 100%;
}
:where([data-pill-frame]).np .nest-value {
    flex: none;
    display: flex;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
}
:where([data-pill-frame]).np .nest-value--money {
    color: var(--rt-yellow);
}
:where([data-pill-frame]).np .nest-muted {
    color: #9a9a9a;
}
:where([data-pill-frame]).np .nest-sage,:where([data-pill-frame]:is(.np,.pill)) .nest-sage {
    color: var(--rt-fg-muted);
}
:where([data-pill-frame]:is(.np,.pill)) .nest-time {
    color: var(--rust);
    font: 500 12px var(--rt-font-meta);
}
:where([data-pill-frame]:is(.np,.pill)) .nest-meta {
    font: 500 13px var(--rt-font-meta);
}
:where([data-pill-frame]).pill {
    --s: var(--pill-scale, 1);
    position: relative;
    box-sizing: border-box;
    display: var(--display);
    align-items: center;
    justify-content: var(--justify);
    inline-size: var(--w);
    max-inline-size: var(--maxw);
    min-inline-size: calc(var(--minw) * var(--s));
    min-block-size: calc(var(--h) * var(--s));
    gap: calc(var(--gap) * var(--s));
    padding: calc(var(--pad-t) * var(--s)) calc(var(--pad-r) * var(--s)) calc(var(--pad-b) * var(--s)) calc(var(--pad-l) * var(--s));
    border: var(--bw) solid var(--c);
    border-radius: var(--r);
    color: var(--rt-fg);
    font-family: var(--family);
    font-size: calc(var(--fs) * var(--s));
    font-weight: var(--weight);
    line-height: var(--lh);
    letter-spacing: var(--spacing);
    text-transform: var(--case);
    text-decoration: none;
}
:where([data-pill-frame]).pill { position: relative; z-index: var(--pill-z); }
:where([data-pill-frame]).pill:active { z-index: var(--pill-z-pressed); }
:where([data-pill-frame]).dotted { border-style: dotted; }
:where([data-pill-frame]).pill.square { --minw: var(--h); justify-content: center; }
:where([data-pill-frame]).fill--glow { background: linear-gradient(180deg, color-mix(in srgb, var(--c) var(--pill-glow-mix), #1c1c1c), #1c1c1c); }
:where([data-pill-frame]).fill--steel { background: linear-gradient(180deg, #2f2f2f 0%, #262626 100%); }
:where([data-pill-frame]).fill--none { background: none; color: var(--c); }
:where([data-pill-frame]).fill--dark { background: linear-gradient(180deg, #2f2f2f 0%, #1c1c1c 100%); }
:where([data-pill-frame]).fill--outline { background: none; color: var(--c); }
:where([data-pill-frame]).fill--tile { background: rgb(17 17 17 / .92); }
:where([data-pill-frame]).pill[data-pill-type="historyHeading"] {
    border-color: #858176;
    color: #ded6c1;
}
:where([data-pill-frame]).pill[data-pill-type="historyEvent"] {
    border-color: #595131;
    background: linear-gradient(180deg, #272417, #181818);
}
:where([data-pill-frame]).fill--solid {
    --fb-hi: color-mix(in srgb, var(--c) 85%, white);
    --fb-mid: var(--c);
    --fb-lo: color-mix(in srgb, var(--c) 82%, #000);
    --fb-lip: color-mix(in srgb, var(--c) 50%, #000);
    --fb-glow: transparent;
    color: #1c0d04;
}
/* No glow, in any state: the fancy button's white letterpress haloes every letter on a white pill. */
:where([data-pill-frame]).fill--solid, :where([data-pill-frame]).fill--solid * { text-shadow: none; }
:where([data-pill-frame]).pill:focus-visible { outline: 2px solid var(--c); outline-offset: 3px; }
:where([data-pill-frame]) .chev {
    display: flex;
    flex: none;
    inline-size: var(--pill-chevron-size);
    block-size: var(--pill-chevron-size);
    margin: var(--pill-chev-margin);
    padding: 0;
    border: 0;
    background: none;
    color: var(--c);
    cursor: pointer;
}
:where([data-pill-frame]) .chev.fold { color: var(--pill-fold-ink); }
:where([data-pill-frame]:is(.np,.pill)) .half {
    position: absolute;
    inset-block: 0;
    inline-size: 50%;
    margin: 0;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
}
:where([data-pill-frame]:is(.np,.pill)) .half.left { inset-inline-start: 0; border-radius: var(--r) 0 0 var(--r); }
:where([data-pill-frame]:is(.np,.pill)) .half.right { inset-inline-end: 0; border-radius: 0 var(--r) var(--r) 0; }
:where([data-pill-frame]:is(.np,.pill)) .half:disabled { cursor: default; }
:where([data-pill-frame]:is(.np,.pill)) .half:focus-visible { outline: 2px solid var(--c); outline-offset: -3px; }
:where([data-pill-frame]).split::before, :where([data-pill-frame]).split::after {
    content: "";
    position: absolute;
    inset-inline-start: 50%;
    inline-size: var(--pill-tick-w);
    block-size: var(--pill-tick-h);
    background: var(--c);
    opacity: var(--pill-tick-alpha);
    pointer-events: none;
}
:where([data-pill-frame]).split::before { top: 0; }
:where([data-pill-frame]).split::after { bottom: 0; }
:where([data-pill-frame]) .chev svg { inline-size: 100%; block-size: 100%; }
:where([data-pill-frame]:is(.np,.pill)) .corner {
    position: absolute;
    top: var(--pill-corner-top);
    right: var(--pill-corner-right);
    color: var(--pill-corner-ink);
    font-family: var(--pill-corner-family);
    font-size: var(--pill-corner-size);
    font-weight: var(--pill-corner-weight);
    line-height: 1;
    text-transform: none;
}

:where([data-pill-frame][data-mvc-pill]) .badge-slot {
    --count-badge-top: 0em;
    --count-badge-end: 0em;
    position: absolute;
    display: flex;
    inset-block-start: calc(var(--mvc-pill-time-top) - var(--mvc-content-top) + var(--mvc-pill-badge-drop));
    inset-inline-start: calc(var(--pill-badge-right-edge) - var(--pill-glyph-start));
    inline-size: 0;
}
:where([data-pill-frame][data-mvc-pill]) .time-before { margin-block-start: var(--mvc-pill-time-drop); }
:where([data-pill-frame][data-mvc-pill]) .bottom-corner { position: absolute; inset: auto .833em .5em auto; }
:where([data-pill-frame][data-mvc-pill]) .meta-line { display: flex; align-items: baseline; gap: .4em; min-inline-size: 0; }
:where([data-pill-frame][data-mvc-pill]) .attribution { flex: none; max-inline-size: 100%; }
:where([data-pill-frame][data-mvc-pill]) .attribution:empty { display: none; }
:where([data-pill-frame][data-mvc-pill]) .second-slot { flex: 1; min-inline-size: 0; }
:where([data-pill-frame])[data-mvc-pill]:has(> .preview-marker) { background: #000; color: #fff; }
:where([data-pill-frame][data-mvc-pill]) .slot-copy { flex: 1; min-inline-size: 0; display: grid; row-gap: var(--pill-second-row-gap); white-space: normal; overflow-wrap: anywhere; }
:where([data-pill-frame][data-mvc-pill]) .slot-corner {
    --pill-corner-size: 1em;
    display: flex;
    align-items: flex-start;
    gap: .4em;
    position: absolute;
    inset: var(--mvc-pill-time-top) .833em auto auto;
}
[data-pill-frame]:is([data-pill-major], :has(> .slot-copy):has(> .chev.fold), :has(> .left-slot)) {
    --pill-leading-space: calc(var(--pill-chevron-left) + var(--pill-chevron-size));
}
[data-pill-frame]:not([data-pill-major]):has(> :is(.slot-copy, .steel-copy)) {
    --pill-active-chevron-left: 0em;
}
[data-pill-frame]:has(> :is(.slot-copy, .steel-copy):not(.glyph-off)) {
    --pill-content-min: var(--pill-icon-size);
}
[data-pill-frame]:has(> :is(.slot-copy, .steel-copy, .text).glyph-off):not([data-pill-major]) {
    --pill-active-title-left: var(--pill-glyph-off-title-left);
    --pill-active-placard-gap: calc(var(--pill-placard-gap) / 2);
}
[data-pill-frame]:has(> :is(.slot-copy, .steel-copy).glyph-off):has(> :is(.chev.fold, .left-slot)):not([data-pill-major]) {
    --pill-active-title-left: max(var(--pill-glyph-off-title-left), var(--pill-leading-space));
}
:where([data-pill-frame])[data-mvc-pill]:has(> .slot-copy, > .text) {
    --fs: var(--mvc-pill-meta-size);
    --family: var(--rt-font-meta);
    --mvc-content-top: .833em;
    padding-block-start: var(--mvc-content-top);
    padding-inline: var(--pill-active-title-left) var(--pill-title-right);
    column-gap: var(--pill-title-right);
    border-radius: var(--pill-corner-radius);
}
:where([data-pill-frame])[data-mvc-pill]:has(> .slot-copy) {
    --mvc-content-top: .4em;
    padding-block: var(--mvc-content-top);
    min-block-size: calc(var(--pill-content-min) + 2 * (var(--mvc-content-top) + var(--bw)));
}
:where([data-pill-frame])[data-mvc-pill="compact"]:has(> .text) { --mvc-content-top: .25em; }
:where([data-pill-frame])[data-mvc-pill]:has(> .slot-copy, > .text) > .chev.fold, :where([data-pill-frame][data-mvc-pill]) .left-slot {
    position: absolute;
    inset-inline-start: var(--pill-active-chevron-left);
    inset-block-start: 50%;
    translate: 0 -50%;
    margin: 0;
}
:where([data-pill-frame][data-mvc-pill]) .mvc-title-line { font-family: var(--rt-font-display); font-size: calc(1em * 5 / 3); }
:where([data-pill-frame][data-mvc-pill]) .mvc-title-line[data-title-fit] { font-size: calc(1em * 5 / 3 * .85); }
:where([data-pill-frame])[data-pill-type="historyHeading"] .mvc-title-line { font-size: 2.25em; }
:where([data-pill-frame])[data-pill-type="historyEvent"] .slot-copy.timed { padding-block-start: .7em; }
:where([data-pill-frame][data-mvc-pill]) .slot-copy.timed { padding-inline-end: 3ch; }
:where([data-pill-frame][data-mvc-pill]) .slot-art {
    --filter-art: var(--pill-icon-size);
    position: absolute;
    inset-block: var(--mvc-content-top);
    inset-inline-start: var(--pill-glyph-start);
    inline-size: var(--pill-icon-size);
    display: flex;
    align-items: center;
}
:where([data-pill-frame])[data-mvc-pill]:has(> .text),:where([data-pill-frame]).np:not(.np--steel, .np--sunken) { background: blue !important; }
:where([data-pill-frame][data-mvc-pill]) .end { margin-inline-start: auto; flex: none; --tree-count-title-size: calc(1em * 5 / 3); --tree-count-title-font: var(--rt-font-display); }
:where([data-pill-frame][data-mvc-pill]) .meta { display: flex; align-items: center; gap: var(--pill-meta-gap); }
/* The outline's box stands --pill-shape-inset inside the pill's borders, whatever its padding. */
:where([data-pill-frame][data-mvc-pill]) .shape {
    display: contents;
    --shape-mt: calc(var(--pill-shape-inset) - var(--pad-t) * var(--s));
    --shape-mb: calc(var(--pill-shape-inset) - var(--pad-b) * var(--s));
    --shape-maxw: var(--pill-shape-maxw);
}
:where([data-pill-frame][data-mvc-pill]) .icon {
    flex: none;
    inline-size: var(--pill-icon);
    block-size: var(--pill-icon);
    background: var(--c);
    mask: var(--art) center / contain no-repeat;
}
:where([data-pill-frame][data-mvc-pill]) .icon.round { scale: var(--pill-icon-round); }
:where([data-pill-frame][data-mvc-pill]) .picture {
    flex: none;
    block-size: var(--pill-icon);
    inline-size: auto;
    object-fit: contain;
}
:where([data-pill-frame][data-mvc-pill]) .picture.title { block-size: var(--filter-art); }
:where([data-pill-frame][data-mvc-pill]) .icon.title {
    inline-size: var(--filter-art);
    block-size: var(--filter-art);
}
:where([data-pill-frame][data-mvc-pill]) .text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--pill-second-row-gap);
    line-height: var(--pill-stack-lh);
}

:where([data-pill-frame][data-variant="steel"]) .badge-slot {
    --count-badge-top: 0em;
    --count-badge-end: 0em;
    position: absolute;
    display: flex;
    inset-block-start: calc(var(--mvc-pill-time-top) - var(--mvc-content-top) + var(--mvc-pill-badge-drop));
    inset-inline-start: calc(var(--pill-badge-right-edge) - var(--pill-glyph-start));
    inline-size: 0;
}
:where([data-pill-frame][data-variant="steel"]) .time-before { margin-block-start: var(--mvc-pill-time-drop); }
:where([data-pill-frame][data-variant="steel"]) .bottom-corner { position: absolute; inset: auto .833em .5em auto; }
:where([data-pill-frame][data-variant="steel"]) .meta-line { display: flex; align-items: baseline; gap: .4em; min-inline-size: 0; }
:where([data-pill-frame][data-variant="steel"]) .attribution { flex: none; max-inline-size: 100%; }
:where([data-pill-frame][data-variant="steel"]) .attribution:empty { display: none; }
:where([data-pill-frame][data-variant="steel"]) .second-slot { flex: 1; min-inline-size: 0; }
:where([data-pill-frame]).steel-row {
    --steel-edge: calc(1em / 12);
    --pill-inner-inset: calc(var(--pill-active-placard-gap) + var(--steel-edge));
    --pill-outer-radius: var(--pill-corner-radius);
    --mvc-content-top: .4em;
    position: relative;
    display: flex;
    align-items: center;
    inline-size: 100%;
    min-block-size: calc(var(--pill-content-min) + 2 * (var(--mvc-content-top) + var(--steel-edge)));
    box-sizing: border-box;
    padding-block: var(--mvc-content-top);
    padding-inline: var(--pill-active-title-left) var(--pill-title-right);
    border: var(--steel-edge) solid var(--rt-fg);
    border-radius: var(--pill-outer-radius);
    background: #252525;
    color: #fff;
    font: var(--mvc-pill-meta-size)/normal var(--rt-font-meta);
}
:where([data-pill-frame]).steel-row:not([data-pill-major]) {
    --pill-active-placard-gap: calc(var(--pill-placard-gap) / 2);
}
:where([data-pill-frame]).steel-row:has(> .steel-value) {
    --mvc-content-top: var(--pill-active-placard-gap);
    padding-inline-start: 0;
    padding-inline-end: var(--pill-active-placard-gap);
    --pill-outer-radius: calc(var(--pill-corner-radius) * .675 + var(--pill-inner-inset));
}
:where([data-pill-frame][data-variant="steel"]) .corner { --pill-corner-size: 1em; display: flex; align-items: flex-start; gap: .4em; position: absolute; inset: var(--mvc-pill-time-top) .533em auto auto; }
:where([data-pill-frame][data-variant="steel"]) .mvc-title-line { font-family: var(--rt-font-display); font-size: calc(1em * 4 / 3); }
:where([data-pill-frame][data-variant="steel"]) .mvc-title-line[data-title-fit] { font-size: calc(1em * 4 / 3 * .85); }
:where([data-pill-frame][data-variant="steel"]) .steel-copy:has(+ .corner) { padding-inline-end: 3ch; }
:where([data-pill-frame][data-variant="steel"]) .left-slot { position: absolute; inset-inline-start: var(--pill-active-chevron-left); inset-block-start: 50%; translate: 0 -50%; }
:where([data-pill-frame]) > .right-slot {
    display: flex;
    flex: none;
    align-items: center;
}
:where([data-pill-frame]:is([data-variant="steel"], :has(> .slot-copy))) > .right-slot {
    block-size: 0;
}
:where([data-pill-frame]) > .right-slot.with-corners {
    align-self: stretch;
    display: grid;
    block-size: auto;
    grid-template-rows: 1fr var(--pill-chevron-ink-height) 1fr;
    justify-items: center;
    row-gap: var(--pill-corner-chevron-gap);
}
:where([data-pill-frame]) > .right-slot.with-corners > .chev {
    grid-row: 2;
    grid-column: 1;
    margin: 0;
}
:where([data-pill-frame]) .right-corner {
    --pill-corner-size: 1em;
    display: flex;
    align-items: center;
    gap: .4em;
    grid-column: 1;
    line-height: 1;
}
:where([data-pill-frame]) .right-corner.top { grid-row: 1; }
:where([data-pill-frame]) .right-corner.bottom { grid-row: 3; }
:where([data-pill-frame]) .right-corner .time-before { margin-block-start: 0; }
:where([data-pill-frame][data-variant="steel"]) > .right-slot {
    margin-inline-start: var(--pill-title-gap);
}
:where([data-pill-frame][data-variant="steel"]) [data-steel-chevron] > .chev {
    margin: 0;
    cursor: inherit;
}
:where([data-pill-frame][data-variant="steel"]) .artwork {
    --filter-art: var(--pill-icon-size);
    position: absolute;
    inset-block: var(--mvc-content-top);
    inset-inline-start: var(--pill-glyph-start);
    inline-size: var(--pill-icon-size);
    display: flex;
    align-items: center;
}
:where([data-pill-frame][data-variant="steel"]) .steel-copy { white-space: normal; overflow-wrap: anywhere; flex: 1; min-inline-size: 0; display: grid; row-gap: var(--pill-second-row-gap); }
:where([data-pill-frame]).steel-row:has(> .steel-value) > .steel-copy {
    margin-inline-start: var(--pill-active-title-left);
}
:where([data-pill-frame][data-variant="steel"]) .steel-value {
    flex: none;
    inline-size: min(var(--rt-count-w), 50%);
    margin-inline-start: var(--pill-title-right);
    border-radius: max(0em, calc(var(--pill-outer-radius) - var(--pill-inner-inset)));
}
:where([data-pill-frame][data-variant="steel"]) .steel-value .plaque-trigger { border-radius: inherit; }
:where([data-pill-frame][data-variant="steel"]) .steel-value .plaque--steel {
    justify-content: flex-start;
    border: .075em solid color-mix(in srgb, var(--rt-fg) 30%, transparent);
    border-radius: inherit;
    font-family: var(--rt-font-display);
    font-size: calc(1em * 4 / 3);
}
:where([data-pill-frame][data-variant="steel"]) .steel-value .plaque-trigger:disabled > .plaque--steel { opacity: 1; }

.plaque-trigger > .mvc-steel {
    --tree-count-width: 100%;
    --tree-count-digit-flex: 1 1 0;
    background: var(--rt-btn-neutral-bg) !important;
}
.plaque-trigger:disabled > .mvc-steel {
    opacity: 1;
    filter: brightness(.8);
}

/* A picker row is one line and short; Contacts' rows keep the pill's own height for their fields. */
    .sr > .np {
        flex: 1;
        min-width: 0;
    }
    .sr--picked > .np {
        outline: 3px solid var(--rt-yellow);
        outline-offset: -3px;
    }
    .sr.pick .np--stack {
        min-height: var(--pick-row, 48px);
    }
    .sr.pick .np--stack .np-face {
        padding-block: 4px;
    }
    .sr.pick .np-label {
        flex-shrink: 1;
        min-width: 0;
    }

/* Map C board sizes. A count too long for its half goes to fitCount, which shrinks it and then takes a second line. */
.ml-feat .np {
        --r: 18px;
        min-height: 56px;
        border-color: var(--rt-yellow);
        background: none;
        font-size: 23px;
        color: var(--rt-yellow);
    }
    .ml-feat .np-face {
        gap: 10px;
        padding-left: 14px;
    }
    .ml-feat .np-tail {
        padding-right: 21px;
    }
    .ml-kind .np {
        --r: 16px;
        min-height: 46px;
        border-color: var(--rust);
        background: none;
        font-size: 18px;
    }
    .ml-kind .np-face {
        padding-left: 8px;
    }
    .ml-kind .np-lead {
        gap: 6px;
    }
    .ml-kind .np-tail {
        padding: 0 14px 0 6px;
    }
    .ml-kind[data-stacked] .np-content {
        display: grid;
        grid-auto-rows: 1fr;
    }
    .ml-kind[data-stacked] .np-tail {
        justify-self: end;
    }

/* The title card pads and spaces its plaque and map 8px, the board's card; other stacked pills keep theirs. */
.sv .np--stack .np-face {
	padding: 8px;
}
.sv .np--stack .np-label {
	gap: 8px;
}

/* Board "B · sunken" draws no chevron on a row, only its art; the row still opens on a tap. */
/* The title is never cut; the count sits at the right edge. */
/* Board "B · sunken": History's header and rows are pressed into the drawer, its text the cream of the past. */
.vh > .ng > .np--sunken {
		--bw: 1.5px;
		min-height: 56px;
		border-color: rgba(244, 232, 208, 0.45);
		box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.7);
	}
	.vh > .ng > .np--sunken .np-face,
	.vh > .ng > .np--sunken .np-label {
		flex: none;
	}
	.vh > .ng > .np--sunken .np-tail {
		margin-left: auto;
	}
	.vh-row > .np .np-face {
		padding-left: 8px;
	}
	.vh-row[data-row="clobbered"] > .np {
		border-color: var(--rust);
	}
	.vh-row[data-row="rejected"] > .np {
		border-color: var(--palette-red);
		background: color-mix(in srgb, var(--palette-red) 7%, #000);
	}
	.vh-row[data-op] > .np .np-fold {
		display: none;
	}
	.vh-row[data-flash] > .np {
		box-shadow: 0 0 0 4px color-mix(in srgb, var(--rt-yellow) 18%, transparent);
	}
	.vh-row .np--detail .np-label {
		white-space: normal;
	}

/* Contact and note, as the Map C board draws them. */
.led > .np {
        --r: 18px;
        min-height: calc(56px * var(--pill-scale, 1));
        border-color: var(--rt-yellow);
        background: none;
    }
    .led > .np .np-face {
        gap: 10px;
        padding-left: calc(14px * var(--pill-scale, 1));
    }

/* Typing, the count grows over the species to fill the pill's face, its number kept on the right. */
/* The board's measures for a line. */
/* A picked line is short and reads on one line: code, then its name. `.line.line--set` outweighs the open
	   line's measures below and HollowPill's stack. */
:where([data-pill-context="quality-planted"]) .line.line--set .np--steel {
		--r: 18px;
		min-height: 46px;
	}
	:where([data-pill-context="quality-planted"]) .line.line--set .np-face {
		padding: 4px 5px 4px 14px;
	}
	:where([data-pill-context="quality-planted"]) .line.line--set .np--stack .np-label {
		flex-direction: row;
		align-items: baseline;
		gap: 8px;
		white-space: nowrap;
		overflow: hidden;
	}
	:where([data-pill-context="quality-planted"]) .line .np--steel {
		--r: 22px;
		min-height: 62px;
		box-shadow:
			inset 0 1px 0 rgba(255, 255, 255, 0.08),
			0 2px 0 #0a0a0a;
	}
	:where([data-pill-context="quality-planted"]) .line .np-face {
		gap: 10px;
		padding: 6px 6px 6px 16px;
	}
	:where([data-pill-context="quality-planted"]) .line .np-label {
		gap: 3px;
	}
	:where([data-pill-context="quality-planted"]) .line:has(.plac:focus) .np-label {
		display: none;
	}

.nest:where([data-pill-context="stats-history"]) .np {
    font-size: 17px;
}
.nest:where([data-pill-context="stats-history"]) .np--small {
    font-size: 15px;
}
.nest:where([data-pill-context="stats-history"]) .np--small .coin {
    height: 14px;
}

.wheel .np-face {
    padding: 0 8px;
}
.wheel .np-label {
    width: 100%;
    min-width: 0;
}
.wheel .swatches .np-plac {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 0;
    width: 100%;
    height: auto;
    aspect-ratio: 1;
    margin: 0;
    padding: 0;
    border-radius: 8px;
}
.wheel .swatches .np-plac[aria-pressed="false"] {
    background: transparent;
    box-shadow: none;
}

.rt-side__backdrop .rt-side__lift > .np {
        transform: translate(4px, -3px) scale(1.03);
        background: #1b1b1b;
        box-shadow: 0 16px 34px rgba(0, 0, 0, 0.85);
    }

/* A bare count in a nest's value slot is its steel readout. */
.np-tail > .tc[data-quantity] {
    box-sizing: border-box;
    display: grid;
    grid-template-columns: 16px minmax(0, 1fr);
    align-content: center;
    gap: 6px;
    inline-size: var(--rt-count-w);
    block-size: calc(42px * var(--pill-scale, 1));
    margin-block: var(--pill-legacy-placard-gap);
    padding-inline: calc(12px * var(--pill-scale, 1));
    border-radius: max(0px, calc(var(--r) - var(--pill-inner-inset)));
    background: var(--rt-btn-neutral-bg);
    box-shadow: 0 2px 0 #111, 0 3px 8px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.12);
    color: #fff;
    font-size: calc(24px * var(--pill-scale, 1));
    line-height: 1;
    text-shadow: 0 1px 0 #000, 0 2px 2px #000;
}
.np-tail > .tc[data-quantity] .tg {
    width: 16px;
    height: 22px;
    margin: 0;
}
.np-tail > .tc[data-quantity] .tc-n {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: right;
}

/* The rim is the only border drawn, so the two can never sit side by side. */
[data-mvc-pill]:has(> .rim) { border-color: transparent; }

/* The entry's name is never the part that is cut: the summary gives way. */
.entry:where([data-entry]) .np-face { flex-shrink: 0; }
	.entry:where([data-entry]) .np-tail { flex: 0 1 auto; min-width: 0; }

@media (hover: hover) {
	.np--steel button:is(.np-plac, .bs-slot):enabled:hover {
		filter: brightness(1.15);
		box-shadow: var(--rt-shadow-btn-lift);
	}
}
.np--steel button:is(.np-plac, .bs-slot):enabled:active {
	filter: none;
	box-shadow: var(--rt-shadow-btn-press);
}
.np--steel button:is(.np-plac, .bs-slot):active {
	transform: none;
	filter: none;
}

.plot-pop .np {
		min-height: 47px;
	}
	.plot-pop .np:has(.pp-pcts) .np-content {
		padding-block: 5px;
	}
	.plot-pop .np-go {
		width: 26px;
		height: 26px;
	}
}
</style>

<!-- One pill of a nested list: two empty buttons, half each (left folds, right opens its drawer; a side with
     nothing to do is disabled), under one content layer drawn across the whole pill that takes no taps but its own buttons. A steel pill
     is not split: it is a plain track whose own steel buttons are its only taps. Its
     colour is its depth, counted from the NestGroups around it. -->
<script lang="ts" module>
import { getContext, setContext } from "svelte";
import { depthColour, listDepth } from "./depthColour";

export type PillAction = { label: string; href?: string; onclick?: () => void };
export type PillAppearance = {
    size: string;
    type: string;
    fill: string | null;
    color?: string;
    href?: string;
    aria?: string;
    current?: boolean;
    square?: boolean;
    dotted?: boolean;
    ticks?: boolean;
    expand?: PillAction & { open: boolean };
    go?: PillAction;
};

const STILL = Symbol("pill-still");
/** Inside a pill a chip is a plain span: its tap belongs to the button around it. A getter, so a pill that gains or
 *  loses a job after mount moves its chips with it. */
export const inPill = (): (() => boolean) => getContext<() => boolean>(STILL) ?? (() => false);
</script>

<script lang="ts">
import type { Snippet } from "svelte";

let {
    appearance,
    steelRow,
    major = false,
    open,
    ontoggle,
    ongo,
    goLabel,
    small = false,
    detail = false,
    dotted = false,
    steel = false,
    sunken = false,
    bare = false,
    stack,
    glyph,
    children,
    values,
    control,
    corner,
    foot,
    topRight,
    bottomRight,
    tickBox,
    ontick,
}: {
    appearance?: PillAppearance;
    major?: boolean;
    steelRow?: { expandChevron: boolean; drawerChevron: boolean };
    /** Set on a pill with children: draws the left chevron. `null` keeps the chevron's space, empty, so a
     *  childless pill lines up with its folding siblings. */
    open?: boolean | null;
    ontoggle?: (e: MouseEvent) => void;
    /** Draws the right ">" and opens the pill's drawer. `null`: nothing to open, and its chips stay plain. */
    ongo?: (() => void) | null;
    goLabel?: string;
    small?: boolean;
    /** A line of small text and one value, never tapped. */
    detail?: boolean;
    /** A calculated value: dotted, unfilled. */
    dotted?: boolean;
    /** A value you can change right here: a steel track with no ticks and no ">". Its tap targets are the steel
     *  buttons the caller puts in it (`button.np-plac`; a display-only value is a span) and, with `ontoggle`, its
     *  left half, which folds it. */
    steel?: boolean;
    /** The past, pressed into the drawer below the live pills: History's header and rows. */
    sunken?: boolean;
    /** A right half with no ">": its mark sits in `values` (a star). */
    bare?: boolean;
    /** The label is several rows, centred on the pill. */
    stack?: "middle";
    glyph?: Snippet;
    children: Snippet;
    values?: Snippet;
    /** A field you change right here (an input): the one part of the content layer that takes a tap. */
    control?: Snippet;
    /** Sits in the pill's top right corner, clear of the centred ">". */
    corner?: Snippet;
    /** Sits in the pill's bottom right corner, the corner's mirror under the ">". */
    foot?: Snippet;
    topRight?: Snippet;
    bottomRight?: Snippet;
    /** Export mode: the tick box, in a column of its own at the left, while the pill slides right past the edge. */
    tickBox?: Snippet;
    ontick?: () => void;
} = $props();

const depth = listDepth();
const glow = $derived(!steel && !!(ontoggle || ongo));
// Shorter a level down, ending on 42.
const height = `${[54, 48, 42][Math.min(Math.max(depth, 1), 3) - 1]}px`;
const chevron = $derived(!!ongo && !steel && !bare);
const id = $props.id();
const split = $derived(!!(appearance?.expand || appearance?.go));
setContext(STILL, () => !!(ontoggle || ongo !== undefined || appearance?.expand || appearance?.go));
</script>

{#snippet chevronArt(down = false)}
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d={down ? "M6 9l6 6 6-6" : "M9 5l7 7-7 7"} />
    </svg>
{/snippet}

{#snippet configuredChevron(path: string, fold: boolean)}
    <span class="chev" class:fold aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d={path} /></svg></span>
{/snippet}
{#snippet drawerChevron(steel = false)}
    <span class="right-slot" class:with-corners={!!(topRight || bottomRight)} data-steel-chevron={steel ? "right" : undefined}>
        {#if topRight}<span class="right-corner top">{@render topRight()}</span>{/if}
        {@render configuredChevron("M9 5l7 7-7 7", false)}
        {#if bottomRight}<span class="right-corner bottom">{@render bottomRight()}</span>{/if}
    </span>
{/snippet}
<!-- A half with nothing to do is still there, disabled, so the other is never wider. -->
{#snippet half(side: "left" | "right", t: PillAction | undefined, open?: boolean)}
    {#if t?.href}<a class="half {side}" href={t.href} aria-label={t.label} aria-expanded={open}></a>
    {:else if t}<button type="button" class="half {side}" aria-label={t.label} aria-expanded={open} onclick={t.onclick}></button>
    {:else}<button type="button" class="half {side}" disabled aria-hidden="true" tabindex="-1"></button>{/if}
{/snippet}

<svelte:element this={appearance?.href ? "a" : "div"} href={appearance?.href}
    aria-label={appearance?.aria} aria-current={appearance?.current}
    data-pill-frame data-pill-major={major ? "" : undefined} data-mvc-pill={appearance?.size} data-pill-type={appearance?.type} data-variant={steelRow ? "steel" : undefined}
    class={steelRow ? "steel-row" : appearance ? "pill fill--" + appearance.fill : "np"}
    class:rt-fancy-btn={appearance?.fill === "solid"} class:dotted={appearance?.dotted}
    class:split={appearance?.ticks ?? split} class:square={appearance?.square}
    class:np--glow={glow} class:np--small={small} class:np--detail={detail} class:np--dotted={dotted} class:np--steel={steel} class:np--sunken={sunken} class:np--stack={stack} class:np--go={ongo} class:np--live-main={ontoggle && !ongo} class:np--live-side={ongo && !ontoggle} class:np--tick={ontick} style:--c={appearance ? appearance.color : depthColour(depth)} style:--h={appearance || steelRow ? undefined : height}
    style:--np-in={appearance || steelRow ? undefined : depth - 1}>
    {#if steelRow}
        {#if steelRow.expandChevron}
            <span class="left-slot" data-steel-chevron="left">{@render configuredChevron("M9 5l7 7-7 7", true)}</span>
        {/if}
        {@render children()}
        {#if steelRow.drawerChevron}
            {@render drawerChevron(true)}
        {/if}
    {:else if appearance}
        {#if appearance.expand}{@render configuredChevron(appearance.expand.open ? "M6 9l6 6 6-6" : "M9 5l7 7-7 7", true)}{/if}
        {@render children()}
        {#if appearance.go}{@render drawerChevron()}{/if}
        {#if split}{@render half("left", appearance.expand, appearance.expand?.open)}{@render half("right", appearance.go)}{/if}
        {#if corner}<span class="corner">{@render corner()}</span>{/if}
    {:else}
    {#if ontick}<button type="button" class="np-tick" aria-label={goLabel} onclick={ontick}>{@render tickBox?.()}</button>{/if}
    {#if !steel || ontoggle}
    <button type="button" class="np-btn np-main" disabled={!ontoggle} aria-hidden={!ontoggle} aria-expanded={open} aria-labelledby="{id}-c" onclick={ontoggle}></button>
    {/if}
    {#if !steel}
    <button type="button" class="np-btn np-side" disabled={!ongo} aria-hidden={!ongo} aria-label={goLabel} aria-labelledby={goLabel ? undefined : `${id}-c`} onclick={ongo}></button>
    {/if}
    <div class="np-content" id="{id}-c">
        <span class="np-face">
            <span class="np-lead">{#if !steel && open !== undefined}<span class="np-fold np-chev">{#if open !== null && ontoggle}{@render chevronArt(open)}{/if}</span>{/if}{@render glyph?.()}</span>
            <span class="np-label" class:np-label--alone={glyph && !values && !stack && !corner}>{@render children()}</span>
        </span>
        {#if values || chevron || corner || foot}
        <span class="np-tail">
            {@render values?.()}
            {#if chevron || corner || foot}
                <span class="np-end">
                    {#if corner}<span class="np-corner">{@render corner()}</span>{/if}
                    <span class="np-chev np-go">{#if chevron}{@render chevronArt()}{/if}</span>
                    {#if foot}<span class="np-corner np-foot">{@render foot()}</span>{/if}
                </span>
            {/if}
        </span>
        {/if}
        {#if control}<span class="np-ctl">{@render control()}</span>{/if}
    </div>
    {/if}
</svelte:element>
