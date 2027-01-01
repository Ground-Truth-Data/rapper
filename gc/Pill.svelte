<style>
:global {
/* On the page, not the pill: a wheel wears them outside a nest too. */
:root {
	--pill-corner-radius: 16px;
	/* Every row pill's border. No kind of pill sets its own. */
	--pill-edge: 2px;
	/* The paper look: the 704 form's own white and black, in the fonts it is typed in. */
	--pill-paper: #ffffff;
	--pill-paper-ink: #1a1a1a;
	--pill-paper-label: 700 12px/14px Arial, Helvetica, sans-serif;
	--pill-paper-number: 700 21px/25px "Courier New", Courier, monospace;
}
[data-pill-frame], [data-nesting], [data-pill-foot] {
	/* Chris: pill spacing */
	--nest-inset: 16px;
	--pill-title-left: 2.6em;
	--pill-title-gap: .25em;
	--pill-art-gap: .567em;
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
	--pill-placard-gap: 1em;

	--pill-leading-space: .75em;
	--pill-glyph-start: calc(var(--pill-leading-space) + var(--pill-glyph-left));
	--pill-content-min: 2em;
	--pill-standard-title-left: max(var(--pill-title-left), calc(var(--pill-glyph-start) + var(--pill-icon-size) + var(--pill-art-gap)));
	--pill-active-title-left: var(--pill-standard-title-left);
	--pill-active-placard-gap: var(--pill-placard-gap);
	--mvc-pill-meta-size: .75rem;
	--mvc-pill-time-top: .15em;
	--mvc-pill-time-drop: .5em;

	--pill-active-chevron-left: var(--pill-chevron-left);
	--pill-tick-w: 1px;
	--pill-tick-h: .4em;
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
	--pill-time-room: 2.6em;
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

:is(.inbox, .rt-fmp) :where([data-pill-frame]) {
    --pill-scale: 0.9;
}
/* Every pill's inside: a tint of its level's colour at the top, then near black, so white words stand out. Only a swipe row differs: a dark card on a grey track, gold once swiped. */
:where([data-pill-frame], [data-pinrow], [data-pill-foot]) {
    --pill-floor: #131313;
    --pill-inside: linear-gradient(180deg, color-mix(in srgb, var(--c) 18%, var(--pill-floor)) 0%, color-mix(in srgb, var(--c) 4%, var(--pill-floor)) 34%, var(--pill-floor) 100%);
    background: var(--pill-inside);
}
:where([data-pill-frame])[data-mvc-pill] {
	--display: flex;
	--maxw: none;
	--minw: 0px;
	--w: 100%;
	--justify: flex-start;
	--r: var(--pill-corner-radius);
	--bw: var(--pill-edge);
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
	/* A blank title holds its line, so the line under it stays second. */
	min-block-size: 1lh;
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
:where([data-pill-frame])[data-mvc-pill="option"] { --h: 34px; --w: auto; --r: 12px; --bw: 1px; --gap: 4px; --pad-t: 0px; --pad-r: 7px; --pad-b: 0px; --pad-l: 7px; --weight: 700; --fs: 0.8rem; --lh: 1.15; }
:where([data-pill-frame])[data-mvc-pill="filtericon"] { --h: 42px; --minw: 42px; --w: auto; --justify: center; --r: 14px; --bw: 1px; --gap: 4px; --pad-t: 2px; --pad-r: 7px; --pad-b: 2px; --pad-l: 7px; }
:where([data-pill-frame])[data-mvc-pill="info"] { --h: 34px; --justify: space-around; --gap: 12px; --pad-t: 4px; --pad-b: 4px; --fs: 16px; }
:where([data-pill-frame])[data-mvc-pill="carousel"] { --h: 0px; --gap: 0px; --pad-r: 0px; --pad-l: 0px; }
:where([data-pill-frame])[data-mvc-pill="media"] { --h: 0px; --gap: 0px; --pad-t: 0px; --pad-r: 0px; --pad-b: 0px; --pad-l: 0px; --mp-border: 0; --mp-radius: calc(var(--r) - var(--bw)); overflow: hidden; }
:where([data-pill-frame])[data-mvc-pill="tile"] { --h: 0px; --w: auto; --justify: center; --r: 16px; --pad-t: 8px; --pad-r: 8px; --pad-b: 8px; --pad-l: 8px; --fs: clamp(17px, 4cqh, 22px); --case: uppercase; --spacing: var(--tile-spacing); }
:where([data-pill-frame]).pill.square { --pad-l: 0px; --pad-r: 0px; }
:where([data-pill-frame]).dim > :not(.half) { opacity: .4; }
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
    --bw: var(--pill-edge);
    --pill-legacy-placard-gap: calc(5px * var(--pill-scale, 1));
    --pill-inner-inset: calc(var(--pill-legacy-placard-gap) + var(--bw));
    min-height: calc(var(--h) * var(--pill-scale, 1));
    border: var(--bw) solid var(--c);
    border-radius: var(--r);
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
:where([data-pill-frame]).np--steel {
    min-height: calc(52px * var(--pill-scale, 1));
    font-size: calc(21px * var(--pill-scale, 1));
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
    box-shadow: var(--rt-shadow-btn);
    color: #fff;
    font-size: calc(24px * var(--pill-scale, 1));
    text-shadow: 0 1px 0 #000, 0 2px 2px #000;
    white-space: nowrap;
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
:where([data-pill-frame]:is(.np,.pill)) :is(.np-btn, .half):active {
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
/* A pill and the element joined under it: one outline, two boxes. */
[data-pill-joined] { display: flex; flex-direction: column; inline-size: 100%; }
[data-pill-joined] > [data-pill-frame]:is([data-mvc-pill], .steel-row) { border-end-start-radius: 0; border-end-end-radius: 0; border-block-end-width: 0; }
[data-pill-foot] {
	--sums-font: 400 1em/1 var(--rt-font-display);
	--sums-sigma-font: 400 1em/1 var(--rt-font-display);
	--sums-art: 1.35em;
	--sums-pad: 2px;
	box-sizing: border-box;
	padding: 0 11px 2px;
	border: var(--pill-edge) solid var(--c);
	border-block-start: 0;
	border-end-start-radius: var(--pill-corner-radius);
	border-end-end-radius: var(--pill-corner-radius);
	background: var(--pill-floor);
	font-size: 14px;
}
:is(.inbox, .rt-fmp) [data-pill-foot] { font-size: 13px; }
/* The past, pressed into the drawer below the live pills: History's heading, which has no art, and its taller rows. */
[data-pill-frame][data-mvc-pill].fill--sunken {
    --rim: 50%;
    min-block-size: 42px;
    border-color: color-mix(in srgb, var(--c) var(--rim), transparent);
    background: linear-gradient(180deg, color-mix(in srgb, color-mix(in srgb, var(--c) 30%, #000) 45%, #121212), #121212);
    box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.7);
}
[data-pill-frame][data-mvc-pill].fill--sunken:has(> .slot-copy:not(.glyph-off)) { --rim: 24%; --pill-leading-space: 5.5px; min-block-size: 63px; }
.fill--sunken > .slot-copy.glyph-off .mvc-title-line { font-size: 24px; line-height: 1; color: #d5cbb8; }
.fill--sunken .slot-art { opacity: 0.7; filter: saturate(0.45); }
[data-pill-frame].fill--paper { --pill-fold-ink: var(--pill-paper-ink); background: var(--pill-paper); color: var(--pill-paper-ink); }
.fill--paper .mvc-title-line, .fill--paper .mvc-title-line[data-title-fit] { font: var(--pill-paper-label); white-space: normal; }
.fill--paper > .end { font: var(--pill-paper-number); }
.fill--paper > .artwork { color: var(--pill-paper-ink); }
/* What is written goes under its label, the pill's full width. */
.steel-row.fill--paper { flex-wrap: wrap; row-gap: var(--pill-second-row-gap); padding: var(--pill-active-placard-gap); }
.steel-row.fill--paper > .steel-copy { flex: 1 0 60%; min-block-size: var(--pill-icon-size); align-content: center; }
.steel-row.fill--paper > .steel-value { flex: 1 0 100%; margin-inline-start: 0; }
.steel-row.fill--paper > .artwork { inset-block: var(--pill-active-placard-gap) auto; block-size: var(--pill-icon-size); }
:where([data-pill-frame])[data-mvc-pill="option"] { color: var(--c); }
[data-pill-frame][data-pill-type="picked"] { --case: none; color: var(--rt-fg); }
[data-pill-frame][data-pill-type="add"] { border-style: dashed; }
:where([data-pill-frame])[data-pill-type="search"] { --r: 999px; --pad-t: 0px; --pad-r: 0px; --pad-b: 0px; --pad-l: 0px; flex: 1; min-width: 0; }
:where([data-pill-frame]).fill--none { background: none; color: var(--c); }
:where([data-pill-frame]).fill--reading { color: var(--c); }
:where([data-pill-frame]).fill--placard { background: var(--rt-btn-neutral-bg); box-shadow: var(--rt-shadow-btn); border-color: transparent; }
:where([data-pill-frame]).fill--steel { background: var(--rt-btn-neutral-bg); box-shadow: var(--rt-shadow-btn); }
:where([data-pill-frame]).fill--tile { background: rgb(17 17 17 / .92); }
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
[data-pill-frame].fill--solid :is(.second-slot, .relative-time, .nest-time) { color: inherit; }
[data-pill-frame].np.fill--solid { padding: 0; }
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

:where([data-pill-frame][data-mvc-pill]) .time-before { margin-block-start: var(--mvc-pill-time-drop); }
:where([data-pill-frame][data-mvc-pill]) .bottom-corner { display: flex; position: absolute; inset: auto .833em calc(var(--mvc-pill-time-top) + var(--mvc-pill-time-drop)) auto; }
/* A picked pill's check can lie on its drawing: an edge in the pill's own colour keeps it clear of a dark one. */
.fill--solid > .bottom-corner { filter: drop-shadow(1.5px 0 0 var(--c)) drop-shadow(-1.5px 0 0 var(--c)) drop-shadow(0 1.5px 0 var(--c)) drop-shadow(0 -1.5px 0 var(--c)); }
:where([data-pill-frame][data-mvc-pill]) .meta-line { display: flex; align-items: last baseline; gap: .4em; min-inline-size: 0; }
:where([data-pill-frame][data-mvc-pill]) .attribution { flex: none; max-inline-size: 100%; }
:where([data-pill-frame][data-mvc-pill]) .attribution:empty { display: none; }
:where([data-pill-frame][data-mvc-pill]) .attribution:has(> .rt-shared) { display: flex; align-items: center; gap: .4em; }
:where([data-pill-frame]) .second-slot { flex: 1; min-inline-size: 0; color: var(--rust); }
:where([data-pill-frame]) .attribution + .second-slot { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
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
:where([data-pill-frame][data-mvc-pill]) .slot-copy.timed:is(:last-child, :has(+ .half)) { padding-inline-end: var(--pill-time-room); }
/* French says "maint." for now. No :where: it has to beat the room every pill starts with. */
html:lang(fr) [data-pill-frame] { --pill-time-room: 3.8em; }
/* The time has the corner to itself: what trails the name stands clear of it. */
:where([data-pill-frame][data-mvc-pill]) .slot-copy.timed ~ .end { margin-inline-end: var(--pill-time-room); }
/* What it looks like, big, at the right: smaller before a number, and clear of the time. A check stands on its corner. */
:where([data-pill-frame][data-mvc-pill]) .side-art { --species-art: var(--side-art, 64px); flex: none; align-self: center; margin-block: -2px; }
:where([data-pill-frame][data-mvc-pill]) .slot-copy:has(+ .side-art) { align-content: center; }
:where([data-pill-frame][data-mvc-pill]) .side-art:has(+ .end) { --species-art: 48px; }
/* In a side drawer the name and the number need the picture's room, and the room of an arrow that isn't there. */
@container (max-width: 340px) {
    [data-pill-frame][data-mvc-pill][data-pill-major]:has(> .side-art + .end):not(:has(> :is(.chev.fold, .left-slot))) { --pill-leading-space: .75em; }
    :where([data-pill-frame][data-mvc-pill]) .side-art:has(+ .end) { display: none; }
}
:where([data-pill-frame][data-mvc-pill]) .slot-copy.timed + .side-art:not(:has(+ .end)) { margin-inline-end: var(--pill-time-room); }
:where([data-pill-frame][data-mvc-pill]) .slot-art {
    --filter-art: var(--pill-icon-size);
    position: absolute;
    inset-block: var(--mvc-content-top);
    inset-inline-start: var(--pill-glyph-start);
    inline-size: var(--pill-icon-size);
    display: flex;
    align-items: center;
}
/* A second name starts at the pill's middle, where its two halves meet. */
:where([data-pill-frame][data-mvc-pill]) .slot-copy:has(+ .second-title) { margin-inline-end: calc(50% - 8px); padding-inline-end: 0; }
:where([data-pill-frame][data-mvc-pill]) .second-title { position: absolute; inset-block: 0; inset-inline: calc(50% + 12px) var(--pill-time-room); display: grid; grid-template-columns: minmax(0, 1fr); align-content: center; }
/* Line art is a mask in the text colour: in a pill it wears the pill's own. */
:where([data-pill-frame]:not(.fill--solid)) :is(.slot-art, .artwork) { color: var(--c); }
:where([data-pill-frame][data-mvc-pill]) .end { margin-inline-start: auto; flex: 0 1 auto; min-inline-size: 0; display: flex; align-items: center; gap: var(--pill-meta-gap); --pill-trail-height: var(--pill-icon-size); --tree-count-title-size: calc(1em * 5 / 3); --tree-count-title-font: var(--rt-font-display); }
/* An area or a place: a steel count's size, ending where its number ends, and cut before it reaches the label. */
:where([data-pill-frame][data-mvc-pill]) .end:has(> :is([data-area], .one-line)) { --tree-count-title-size: 18px; margin-inline-end: calc(var(--pill-placard-gap) / 2 + 14px - var(--pill-title-right)); }
/* Several people take as many lines as they need, beside a title that keeps its own room. */
:where([data-pill-frame][data-mvc-pill]) .end:has(> .id-pill ~ .id-pill) { flex-wrap: wrap; justify-content: flex-end; }
:where([data-pill-frame][data-mvc-pill]) .slot-copy:has(+ .end > .id-pill ~ .id-pill) { flex: none; }
/* What a fact is called stays whole; its long value is what gets cut. */
:where([data-pill-frame][data-mvc-pill]) .slot-copy:has(+ .end > .one-line.hero) { flex: none; }
/* Trailing words end in "…", and leave the title its room. */
:where([data-pill-frame][data-mvc-pill]) .end:not(:has(*)) { display: block; max-inline-size: 65%; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
/* A version's Restore stands in the row, so a long line stops at it, and reaches the pill's bottom. */
:where([data-pill-frame][data-mvc-pill]) .slot-copy + .end:has(> [data-restore]) { flex: none; align-self: flex-end; margin: 0 calc(var(--pill-title-right) * -1) calc(var(--mvc-content-top) * -1) 0; }
:where([data-pill-frame][data-mvc-pill]) .meta { display: flex; align-items: center; gap: var(--pill-meta-gap); }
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

:where([data-pill-frame][data-variant="steel"]) .time-before { margin-block-start: var(--mvc-pill-time-drop); }
:where([data-pill-frame][data-variant="steel"]) .meta-line { display: flex; align-items: baseline; gap: .4em; min-inline-size: 0; }
:where([data-pill-frame][data-variant="steel"]) .attribution { flex: none; max-inline-size: 100%; }
:where([data-pill-frame][data-variant="steel"]) .attribution:empty { display: none; }
:where([data-pill-frame]):is(.steel-row, .swipe-row) {
    position: relative;
    inline-size: 100%;
    box-sizing: border-box;
    border: var(--pill-edge) solid var(--c);
    border-radius: var(--pill-outer-radius);
}
/* The card sits in a groove, and the track's right end holds the grip. The edge is its level's colour. */
:where([data-pill-frame]).swipe-row {
    background: var(--swipe-track);
    --pill-outer-radius: calc(var(--rt-r) + var(--swipe-groove));
    padding: calc(var(--swipe-groove) / 2 - var(--pill-edge)) calc(var(--swipe-end) - var(--pill-edge)) calc(var(--swipe-groove) / 2 - var(--pill-edge)) calc(var(--swipe-groove) - var(--pill-edge));
}
:where([data-pill-frame]).steel-row {
    --pill-inner-inset: calc(var(--pill-active-placard-gap) + var(--pill-edge));
    --pill-outer-radius: var(--pill-corner-radius);
    --mvc-content-top: .4em;
    display: flex;
    align-items: center;
    min-block-size: calc(var(--h) * var(--pill-scale, 1));
    padding-block: var(--mvc-content-top);
    padding-inline: var(--pill-active-title-left) var(--pill-title-right);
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
/* What stands under the arrow never makes its row taller. */
:where([data-pill-frame]) .right-corner.bottom { grid-row: 3; block-size: 0; }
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
/* No title: the button takes the row beside the art, as tall as its words, and the art stands level with their first line. */
[data-pill-frame].steel-row > .steel-copy.untitled { display: none; }
[data-pill-frame].steel-row > .steel-copy.untitled ~ .steel-value { flex: 1; min-inline-size: 0; margin-inline-start: var(--pill-active-title-left); }
[data-pill-frame].steel-row:has(> .steel-copy.untitled) > .artwork { align-items: flex-start; }
:where([data-pill-frame][data-variant="steel"]) .steel-value .plaque--steel {
    justify-content: flex-start;
    /* Several names stay inside the button: they wrap, each no wider than it. */
    flex-wrap: wrap;
    min-inline-size: 0;
    border-radius: inherit;
    color: #fff;
    font-family: var(--rt-font-display);
    font-size: calc(1em * 4 / 3);
    text-shadow: 0 1px 0 #000, 0 2px 2px #000;
}
:where([data-pill-frame][data-variant="steel"]) .steel-value .plaque-trigger:disabled > .plaque--steel { opacity: 1; }
:where([data-pill-frame][data-variant="steel"]) .steel-value .plaque--steel > * { max-inline-size: 100%; }

.plaque-trigger > .mvc-steel {
    background: var(--rt-btn-neutral-bg) !important;
}
.plaque-trigger:disabled > .mvc-steel {
    opacity: 1;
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

/* Typing, the count grows over the species to fill the pill's face, its number kept on the right. */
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
        box-shadow: 0 16px 34px rgba(0, 0, 0, 0.85);
    }

/* A bare count in a nest's value slot is its steel readout. */
.np-tail > .tc[data-quantity] {
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
    inline-size: var(--rt-count-w);
    block-size: calc(42px * var(--pill-scale, 1));
    margin-block: var(--pill-legacy-placard-gap);
    padding-inline: calc(12px * var(--pill-scale, 1));
    border-radius: max(0px, calc(var(--r) - var(--pill-inner-inset)));
    background: var(--rt-btn-neutral-bg);
    box-shadow: var(--rt-shadow-btn);
    color: #fff;
    font-size: calc(24px * var(--pill-scale, 1));
    line-height: 1;
    text-shadow: 0 1px 0 #000, 0 2px 2px #000;
}

/* The rim is the only border drawn, so the two can never sit side by side. */
[data-mvc-pill]:has(> .rim) { border-color: transparent; }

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
    variant?: "hollow";
    size: string;
    type: string;
    fill: string | null;
    color?: string;
    href?: string;
    /** A link that lights gold under the mouse and the finger, and what its tap does. */
    light?: (e: MouseEvent & { currentTarget: HTMLAnchorElement }) => void;
    aria?: string;
    current?: boolean;
    square?: boolean;
    dotted?: boolean;
    /** Can't be picked: its icon and writing fade, its border and inside don't. */
    dim?: boolean;
    ticks?: boolean;
    /** Open `null`: a left half that opens something and folds nothing, so it draws no chevron. */
    expand?: PillAction & { open: boolean | null };
    /** `bare`: a right half that picks, so it draws no chevron. */
    go?: PillAction & { bare?: boolean };
};

type SteelAppearance = {
    variant: "steel";
    expandChevron: boolean;
    drawerChevron: boolean;
    fill?: string;
};
/** A track for a card that slides in it, in its nest's colour. */
type SwipeAppearance = { variant: "swipe" };

const STILL = Symbol("pill-still");
/** Inside a pill a chip is a plain span: its tap belongs to the button around it. A getter, so a pill that gains or
 *  loses a job after mount moves its chips with it. */
export const inPill = (): (() => boolean) => getContext<() => boolean>(STILL) ?? (() => false);
/** A button holds its chips still: a tap anywhere on it is the button's. */
export const holdChips = () => setContext(STILL, () => true);
</script>

<script lang="ts">
import type { Snippet } from "svelte";

let {
    appearance: presentation,
    depth = listDepth(),
    major = false,
    open,
    ontoggle,
    ongo,
    goLabel,
    small = false,
    detail = false,
    dotted = false,
    steel = false,
    bare = false,
    picked = false,
    stack,
    glyph,
    children,
    values,
    control,
    corner,
    foot,
    topRight,
    bottomRight,
    below,
    tickBox,
    ontick,
}: {
    appearance?: PillAppearance | SteelAppearance | SwipeAppearance;
    /** Told to a nest's heading, which stands one level above the list it is drawn from. */
    depth?: number;
    major?: boolean;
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
    /** A right half with no ">": its mark sits in `values` (a star). */
    bare?: boolean;
    /** Filled with its own colour, its writing black. */
    picked?: boolean;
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
    /** A second element under the pill, joined so the two read as one. It grows on its own; the pill keeps its own
     *  height, so its art and chevrons stay centred on the pill. */
    below?: Snippet;
    /** Export mode: the tick box, in a column of its own at the left, while the pill slides right past the edge. */
    tickBox?: Snippet;
    ontick?: () => void;
} = $props();

const swipe = $derived(presentation?.variant === "swipe");
const appearance = $derived(presentation?.variant === "steel" || presentation?.variant === "swipe" ? undefined : presentation);
const steelRow = $derived(presentation?.variant === "steel" ? presentation : undefined);
const borderColour = $derived(swipe || steelRow ? "var(--nested-colour)" : appearance ? appearance.color : depthColour(depth));
const glow = $derived(!steel && !!(ontoggle || ongo));
// Shorter a level down, ending on 42.
const height = $derived(`${[54, 48, 42][Math.min(Math.max(depth, 1), 3) - 1]}px`);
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
{#snippet half(side: "left" | "right", t: PillAction | undefined, open?: boolean | null)}
    {#if t?.href}<a class="half {side}" href={t.href} aria-label={t.label} aria-expanded={open}></a>
    {:else if t}<button type="button" class="half {side}" aria-label={t.label} aria-expanded={open} onclick={t.onclick}></button>
    {:else}<button type="button" class="half {side}" disabled aria-hidden="true" tabindex="-1"></button>{/if}
{/snippet}

{#snippet frame()}
<!-- svelte-ignore a11y_no_static_element_interactions (only a link gets the click) -->
<svelte:element this={appearance?.href ? "a" : "div"} href={appearance?.href} class:gold-lit={appearance?.href && appearance.light}
    onclick={appearance?.href ? appearance.light : undefined}
    aria-label={appearance?.aria} aria-current={appearance?.current}
    data-pill-frame data-pill-major={major ? "" : undefined} data-mvc-pill={steelRow ? "title" : appearance?.size} data-pill-type={appearance?.type} data-variant={steelRow ? "steel" : undefined}
    class={swipe ? "swipe-row" : steelRow ? ["steel-row", steelRow.fill && "fill--" + steelRow.fill] : appearance ? "pill fill--" + appearance.fill : "np"}
    class:rt-fancy-btn={picked || appearance?.fill === "solid"} class:fill--solid={picked || appearance?.fill === "solid"} class:dotted={appearance?.dotted} class:dim={appearance?.dim}
    class:split={appearance?.ticks ?? split} class:square={appearance?.square}
    class:np--glow={glow} class:np--small={small} class:np--detail={detail} class:np--dotted={dotted} class:np--steel={steel} class:np--stack={stack} class:np--go={ongo} class:np--live-main={ontoggle && !ongo} class:np--live-side={ongo && !ontoggle} class:np--tick={ontick} style:--c={borderColour} style:--h={appearance || steelRow || swipe ? undefined : height}
    style:--np-in={appearance || steelRow || swipe ? undefined : depth - 1}>
    {#if swipe}{@render children()}
    {:else if steelRow}
        {#if steelRow.expandChevron}
            <span class="left-slot" data-steel-chevron="left">{@render configuredChevron("M9 5l7 7-7 7", true)}</span>
        {/if}
        {@render children()}
        {#if steelRow.drawerChevron}
            {@render drawerChevron(true)}
        {/if}
    {:else if appearance}
        {#if appearance.expand && appearance.expand.open !== null}{@render configuredChevron(appearance.expand.open ? "M6 9l6 6 6-6" : "M9 5l7 7-7 7", true)}{/if}
        {@render children()}
        {#if appearance.go && !appearance.go.bare}{@render drawerChevron()}{/if}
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
{/snippet}
{#if below}
    <div data-pill-joined style:--c={borderColour}>
        {@render frame()}
        <div data-pill-foot>{@render below()}</div>
    </div>
{:else}{@render frame()}{/if}
