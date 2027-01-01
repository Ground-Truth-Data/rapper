<script lang="ts">
import { onMount } from "svelte";
import { cubicOut } from "svelte/easing";
import { fade, fly, type FadeParams } from "svelte/transition";
import type { Snippet } from "svelte";
import { m } from "$parent/src/lib/paraglide/messages";
import Icon from "$gc/Icon.svelte";
import Plaque from "$gc/Plaque.svelte";
import { overlayPortal } from "./overlayPortal";
import { Z_OVER_HANDS } from "$gc/zTiers";

// The outro drops pointer-events the instant it starts so a frozen WAAPI
// clock (backgrounded tab, app switch — see waapiWatchdog) can't leave taps
// blocked for seconds while the ghost fades. The intro restores
// pointer-events because a cancelled-mid-flight outro revives the SAME
// element, styles included.
function fadeInAlive(node: HTMLElement, params?: FadeParams) {
	node.style.pointerEvents = "";
	return fade(node, params);
}
function fadeOutInert(node: HTMLElement, params?: FadeParams) {
	node.style.pointerEvents = "none";
	return fade(node, params);
}

// GEOMETRY: the card is ALWAYS top-aligned, so the keypad covers only its
// lower part — no anchor maths, no clamp.
//
// z-index is ABOVE nav/footer only because the root PORTALS out of the page
// (use:overlayPortal) — `.mobile-content`'s z-index:0 would otherwise trap
// it BELOW them.
//
// No "open" prop — mount = open, unmount = closed.

type Props = {
	onClose: () => void;
	// Escape, when it must not do what closing does (a drawer that saves on close).
	onEscape?: () => void;
	children: Snippet;
	title?: string;
	// An image drawn before the title.
	titleSrc?: string;
	// The title, its picture with it, is a steel button that does this.
	onTitle?: () => void;
	// A dim second line under the title (inline header only).
	subtitle?: string;
	// A sheet's own big title, with more room above it (inline header only).
	big?: boolean;
	// A small caps label in place of the title, when the body leads with a
	// name of its own (inline header only).
	kicker?: string;
	// Renders an inline confirm button beside the title instead of the
	// corner ×; tapping it calls onConfirm (falling back to onClose).
	confirmLabel?: string;
	onConfirm?: () => void;
	// Greys the confirm button until there is something to confirm.
	confirmDisabled?: boolean;
	// Pushed up, its handle closes it as a tap beside it does, never as OK does.
	handleCloses?: boolean;
	// Sits just left of the confirm button, or of the ✕ in a drawer.
	headerAction?: Snippet;
	// Ignored in drawer mode (always full-width).
	width?: string;
	// A full-width sheet that slides down from the top edge; the keypad covers its foot.
	drawer?: boolean;
	// A drawer that comes in from the right instead, the height of the phone, with what it was opened from dark beside it.
	side?: boolean;
	// A drawer whose body runs the full card width, for row lists that go
	// wall to wall like the cache app's.
	wide?: boolean;
	// INPUT-FREE popovers only (no keyboard can open under them): bottom-align
	// the card a small gap above this element's bottom edge instead.
	anchorBottomEl?: HTMLElement | null;
	// "bottom" (default) parks over the element, clear of its bottom border;
	// "top" parks fully outside it (footer confirms: button row stays visible).
	anchorEdge?: "bottom" | "top";
	// Hang the card under this element, which stays in view above it.
	under?: HTMLElement | null;
	// The caller renders its own dimming (e.g. RowSpotlight) — the backdrop
	// still fills the screen and owns tap-away, it just paints nothing.
	clearBackdrop?: boolean;
	// No ✕: the body has its own way to finish.
	noClose?: boolean;
	// Push the card down from the top edge (a CSS length).
	top?: string;
	// Keep the card this far above the bottom edge (a CSS length), e.g. clear of a tab bar.
	bottom?: string;
};

let {
	onClose,
	onEscape,
	children,
	title,
	titleSrc,
	onTitle,
	subtitle,
	big,
	kicker,
	confirmLabel,
	onConfirm,
	confirmDisabled,
	handleCloses,
	headerAction,
	width,
	drawer,
	side,
	wide,
	anchorBottomEl,
	anchorEdge = "bottom",
	under,
	clearBackdrop,
	noClose,
	top,
	bottom,
}: Props = $props();

// How far the root's bottom padding must grow so the card's lower edge sits
// ANCHOR_GAP px above the anchor's bottom edge. Both rects come from
// getBoundingClientRect, so the maths hold inside the transformed phone frame too.
const ANCHOR_GAP = 10;
let rootEl = $state<HTMLElement | null>(null);
let anchorPad = $state<number | null>(null);
$effect(() => {
	const anchor = anchorBottomEl;
	const root = rootEl;
	if (!anchor || !root || drawer) {
		anchorPad = null;
		return;
	}
	const measure = () => {
		const anchorRect = anchor.getBoundingClientRect();
		anchorPad = Math.max(
			8,
			root.getBoundingClientRect().bottom -
				(anchorEdge === "top" ? anchorRect.top : anchorRect.bottom) +
				ANCHOR_GAP,
		);
	};
	measure();
	window.addEventListener("resize", measure);
	return () => window.removeEventListener("resize", measure);
});

let underPad = $state<number | null>(null);
$effect(() => {
	const above = under;
	const root = rootEl;
	if (!above || !root) {
		underPad = null;
		return;
	}
	let frame = 0;
	// Every frame: the row can still be gliding to its place as the card opens.
	const follow = () => {
		const r = root.getBoundingClientRect();
		underPad = Math.max(8, (above.getBoundingClientRect().bottom - r.top) / (r.height / root.offsetHeight));
		frame = requestAnimationFrame(follow);
	};
	follow();
	return () => cancelAnimationFrame(frame);
});

onMount(() => {
	function onKey(e: KeyboardEvent) {
		// Only the sheet on top answers, not the one it opened over.
		if (e.key === "Escape" && [...document.querySelectorAll(".cache-popover-root:not([inert])")].at(-1) === rootEl) {
			e.stopPropagation();
			(onEscape ?? onClose)();
		}
	}
	window.addEventListener("keydown", onKey, { capture: true });
	return () => {
		window.removeEventListener("keydown", onKey, { capture: true });
	};
});

function handleBackdropPointerDown(e: PointerEvent) {
	// target === root means the tap landed on the backdrop itself — the card
	// stopPropagation's its own pointerdown, so card taps never reach here.
	if (e.target === e.currentTarget) {
		e.preventDefault();
		e.stopPropagation();
		onClose();
	}
}

let handleDownY = 0;
let handleDragged = false;

function swallow(e: Event) {
	e.stopPropagation();
}

/** The handle says OK, or only closes while OK is off or `handleCloses`. */
const putAway = () => (confirmDisabled || handleCloses ? onClose() : (onConfirm ?? onClose)());
</script>

<div
    bind:this={rootEl}
    class="cache-popover-root {drawer ? 'cache-popover-root--drawer' : ''} {side ? 'cache-popover-root--side' : ''} {anchorPad != null ? 'cache-popover-root--anchored' : ''} {clearBackdrop ? 'cache-popover-root--clear' : ''}"
    style:z-index={Z_OVER_HANDS}
    style:padding-top={underPad === null ? top : `${underPad}px`}
    style:padding-bottom={bottom ? bottom : anchorPad != null ? `${anchorPad}px` : null}
    use:overlayPortal
    in:fadeInAlive|global={{ duration: 180 }}
    out:fadeOutInert|global={{ duration: drawer ? 380 : 180 }}
    onpointerdown={handleBackdropPointerDown}
    onkeydown={() => {}}
    role="presentation"
>
    <div
        class="cache-popover-card rt-popover-surface {width != null || drawer ? 'cache-popover-card--narrow' : ''} {drawer ? 'cache-popover-card--drawer' : ''} {side ? 'cache-popover-card--side' : ''} {wide ? 'cache-popover-card--wide' : ''}"
        style={width != null && !drawer ? `width:${width};` : ''}
        in:fly|global={{ x: side ? "100%" : 0, y: drawer && !side ? -420 : 0, duration: drawer ? 500 : 0, easing: cubicOut, opacity: 1 }}
        out:fly|global={{ x: side ? "100%" : 0, y: drawer && !side ? -420 : 0, duration: drawer ? 380 : 0, easing: cubicOut, opacity: 1 }}
        onpointerdown={swallow}
        onclick={swallow}
        onkeydown={swallow}
        role="dialog"
        aria-modal="true"
        tabindex="-1"
    >
        <div class="cache-popover-scroll rt-scroll-inset">
        {#if confirmLabel}
            <div class="cache-popover-header" class:cache-popover-header--big={big} class:cache-popover-header--action={headerAction}>
                {#if title && onTitle}
                    <Plaque class="plaque--steel" style="font: inherit" onclick={onTitle}><span class="cache-popover-title cache-popover-title--inline">{#if titleSrc}<img class="cache-popover-title-glyph" src={titleSrc} alt="" />{/if}{title}</span></Plaque>
                {:else if title}
                    <span class="cache-popover-title cache-popover-title--inline">{#if titleSrc}<img class="cache-popover-title-glyph" src={titleSrc} alt="" />{/if}{#if subtitle}<span class="cache-popover-title-stack">{title}<small>{subtitle}</small></span>{:else}{title}{/if}</span>
                {:else if kicker}
                    <span class="cache-popover-kicker">{kicker}</span>
                {/if}
                {@render headerAction?.()}
                <button
                    type="button"
                    class="cache-popover-ok rt-fancy-btn"
                    disabled={confirmDisabled}
                    onclick={(e) => {
                        e.stopPropagation();
                        (onConfirm ?? onClose)();
                    }}
                    onpointerdown={(e) => e.stopPropagation()}
                >
                    {confirmLabel}
                </button>
            </div>
        {:else}
            {#if title}
                <span class="cache-popover-title">{#if titleSrc}<img class="cache-popover-title-glyph" src={titleSrc} alt="" />{/if}{title}</span>
            {/if}
            {#if headerAction}<span class="cache-popover-beside-x">{@render headerAction()}</span>{/if}
            {#if !noClose}<button
                type="button"
                class="cache-popover-close rt-popover-close"
                aria-label={m.gc_close()}
                onclick={(e) => {
                    e.stopPropagation();
                    onClose();
                }}
                onpointerdown={(e) => e.stopPropagation()}
            >
                <Icon name="close-x" />
            </button>{/if}
        {/if}
        <div class="cache-popover-body {!confirmLabel && !title && !noClose ? 'cache-popover-body--under-x' : ''}">
            {@render children()}
        </div>
        </div>
        {#if drawer && !side}
            <button
                type="button"
                class="cache-drawer-handle"
                aria-label={m.gc_close()}
                onpointerdown={(e) => {
                    handleDownY = e.clientY;
                    handleDragged = false;
                    e.currentTarget.setPointerCapture(e.pointerId);
                }}
                onpointerup={(e) => {
                    const dy = handleDownY - e.clientY;
                    handleDragged = Math.abs(dy) >= 6;
                    // A finger that moved gets no click, so a swipe up closes here. A tap waits for its click: closed on
                    // pointerup, that click lands on whatever the drawer uncovered.
                    if (dy > 20) putAway();
                }}
                onclick={(e) => {
                    e.stopPropagation();
                    if (!handleDragged) putAway();
                }}
            ></button>
        {/if}
    </div>
</div>

<style>
    .cache-popover-root {
        position: fixed;
        inset: 0;
        background: var(--rt-popover-scrim);
        backdrop-filter: blur(2px);
        -webkit-backdrop-filter: blur(2px);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-start;
        --pad-top: max(8px, env(safe-area-inset-top));
        padding-top: var(--pad-top);
        /* The keypad slides over the card like over any page; the card never shrinks for it. */
        padding-bottom: 8px;
        /* The card's room, for bodies to size against. Not cqh: iPhone Safari keeps a size container's
           cqh from an earlier layout, so a sheet stayed half height. */
        --pop-h: calc(100dvh - var(--pad-top) - 8px);
        box-sizing: border-box;
        cursor: pointer;
        overflow: hidden;
    }

    /* Glass + gold border + radius + shadow come from the universal .rt-popover-surface (mobile.css). */
    .cache-popover-card {
	--scroll-inset: 1rem;
        /* kvTable's bleed: a key | value table runs wall to wall. */
        --wall: 1.25rem;
        position: relative;
        flex-shrink: 0;
        cursor: default;
        outline: none;
        max-width: calc(100% - 2rem);
        max-height: 100%;
        /* The edge never scrolls: only the inner box does, so nothing slides under the border or its curve. */
        display: flex;
        flex-direction: column;
        overflow: hidden;
        font-size: 1.25rem;
    }
    :global(:where(.cache-popover-scroll)) {
        overflow: hidden auto;
    }
    /* Up and down only: a child a pixel too wide would otherwise grow a sideways scrollbar. */
    .cache-popover-scroll {
        min-height: 0;
        padding: 1rem 1.25rem;
    }

    /* No transition: the padding must land measured on the first effect
       tick, not slide into place. */
    .cache-popover-root--anchored {
        justify-content: flex-end;
        transition: none;
    }

    /* A window-blind pulled down from the top edge: flush with the top, gold
       border + radius on the bottom edge, grab-handle marks the pull edge. */
    /* A drawer lies over the page it belongs to, so it draws at the page's zoom: rows on it and on
       the page are the same size on every pane. Viewport units zoom with it, hence the division. */
    .cache-popover-root--drawer {
        --pad-top: 0px;
        --pop-h: calc((100dvh / var(--shell-zoom, 1) - 8px) * 2 / 3);
        align-items: stretch;
        zoom: var(--shell-zoom, 1);
    }

    :global([data-app-root]:has(.mobile-shell)) .cache-popover-card--drawer {
        max-width: 100%;
    }

    .cache-popover-root--clear {
        background: transparent;
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
    }

    .cache-popover-card--drawer {
        width: 100%;
        /* As wide as the phone where a page has no app round it. */
        max-width: var(--phone-width);
        margin-inline: auto;
        /* It never reaches the floor: the page it dropped over stays in sight (Chris). */
        max-height: calc(200% / 3);
        border: none;
        border-bottom: 2px solid var(--rt-yellow);
        border-radius: 0 0 34px 34px;
        padding-bottom: 10px;
        /* Opaque — the sheet lies directly over the app header, which bled through glass. */
        --nest-surface: #070707;
        background: var(--nest-surface);
        box-shadow:
            0 20px 50px rgba(0, 0, 0, 0.7),
            0 8px 30px color-mix(in srgb, var(--rt-yellow) 14%, transparent);
    }

    .cache-popover-root--side {
        --pop-h: calc(100dvh / var(--shell-zoom, 1));
        padding-bottom: 0;
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
    }
    .cache-popover-card--drawer.cache-popover-card--side {
        width: 85%;
        height: 100%;
        max-height: 100%;
        max-width: calc(var(--phone-width) * .85);
        margin-inline: auto max(0px, (100% - var(--phone-width)) / 2);
        padding-bottom: 0;
        border: solid var(--rt-yellow);
        border-width: 0 0 0 1.5px;
        border-radius: 0;
    }
    .cache-popover-card--side :is(.cache-popover-scroll, .cache-popover-body) {
        flex-grow: 1;
    }
    :global([data-app-root]:has(.mobile-shell)) .cache-popover-card--drawer.cache-popover-card--side {
        max-width: 85%;
        margin-inline-end: 0;
    }

    /* A drawer's list marked data-drawer-rows is the only thing in it that scrolls: its title and search box stay still.
       No specificity, so a body's own layout wins. */
    :global(:where(.cache-popover-card--drawer .cache-popover-scroll:has([data-drawer-rows]))) {
        display: flex;
        flex-direction: column;
        overflow: hidden;
    }
    :global(:where(.cache-popover-card--drawer .cache-popover-scroll :has([data-drawer-rows]))) {
        display: flex;
        flex-direction: column;
        min-height: 0;
    }
    /* Centred by auto margins, which a column would otherwise shrink to their content. */
    :global(:where(.cache-popover-card--drawer .cache-popover-scroll:has([data-drawer-rows]) > :is(.cache-popover-header, .cache-popover-body))) {
        width: 100%;
    }
    :global(:where(.cache-popover-card--drawer .cache-popover-scroll:has([data-drawer-rows]) > .cache-popover-header)) {
        flex: none;
    }
    :global(:where(.cache-popover-card--drawer [data-drawer-rows])) {
        min-height: 0;
        overflow: hidden auto;
    }

    .cache-popover-card--drawer .cache-popover-scroll {
        padding: max(0.9rem, env(safe-area-inset-top)) 22px 0;
    }
    .cache-popover-card--drawer .cache-popover-body,
    .cache-popover-card--drawer .cache-popover-header {
        max-width: 21rem;
        margin-left: auto;
        margin-right: auto;
    }
    .cache-popover-card--wide .cache-popover-body,
    .cache-popover-card--drawer .cache-popover-header--action {
        max-width: none;
    }

    .cache-drawer-handle {
        display: block;
        flex: none;
        width: 100%;
        height: 1.4rem;
        margin-top: 14px;
        touch-action: none;
        padding: 0;
        border: none;
        background: transparent;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
    }
    .cache-drawer-handle::after {
        content: "";
        display: block;
        width: 64px;
        height: 5px;
        margin: 0 auto;
        border-radius: 9px;
        background: #555;
    }
    .cache-drawer-handle:active::after {
        background: #777;
    }

    /* A fixed `width` was passed (e.g. Quality 704's 250px) — drop the min-width
       so the body fits the slimmer card instead of overflowing. */
    .cache-popover-card--narrow .cache-popover-body {
        min-width: 0;
    }

    /* No label beside the input in the narrow variant, so it fills the card
       width instead of keeping its default intrinsic size. */
    .cache-popover-card--narrow .cache-popover-body :global(input),
    .cache-popover-card--narrow .cache-popover-body :global(textarea) {
        width: 100%;
        box-sizing: border-box;
    }

    /* Colour + active state come from .rt-popover-close (mobile.css). */
    .cache-popover-close {
        position: absolute;
        top: 0.25rem;
        right: 0.25rem;
        width: 2.25rem;
        height: 2.25rem;
    }

    /* Drawer mode: the card is flush with the screen top, so the
       corner-pinned ✕ would land under the clock. */
    .cache-popover-card--drawer .cache-popover-close {
        top: max(calc(0.25rem + 12px), env(safe-area-inset-top));
        right: 22px;
        width: 44px;
        height: 44px;
        border-radius: 14px;
        border: 1.5px solid rgba(255, 255, 255, 0.17);
        background-size: 44% 44%;
    }
    /* One icon button, the ✕'s twin, 10px to its left. */
    .cache-popover-beside-x {
        position: absolute;
        top: max(calc(0.25rem + 12px), env(safe-area-inset-top));
        right: 76px;
    }
    .cache-popover-beside-x > :global(*) {
        display: flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        width: 44px;
        height: 44px;
        border-radius: 14px;
        border: 1.5px solid rgba(255, 255, 255, 0.17);
    }
    .cache-popover-card--drawer .cache-popover-scroll > .cache-popover-title {
        max-width: 21rem;
        margin-left: auto;
        margin-right: auto;
        font-size: 32px;
        line-height: 1;
        min-height: 44px;
        display: flex;
        align-items: center;
    }

    .cache-popover-title {
        display: block;
        color: var(--rt-yellow);
        font-size: 1.5rem;
        font-weight: 500;
        text-transform: lowercase;
        /* The shared display-type shadow, same as every plaque name. */
        text-shadow:
            1px 1px 0 rgba(0, 0, 0, 0.9),
            2px 2px 4px rgba(0, 0, 0, 0.7),
            0 0 8px rgba(0, 0, 0, 0.5);
        margin-bottom: 0.75rem;
        padding-left: 5px;
        padding-right: 2rem;
    }

    .cache-popover-title-glyph {
        height: 1.6em;
        width: auto;
        flex: none;
        margin: -0.3em 0.3em -0.3em 0;
        vertical-align: middle;
    }

    .cache-popover-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        margin-bottom: 0.75rem;
    }

    .cache-popover-header--big {
        margin-top: 14px;
    }
    .cache-popover-header--big .cache-popover-title--inline {
        font-size: 2.2rem;
    }

    .cache-popover-title--inline {
        display: inline-flex;
        align-items: center;
        /* Beside a long button it takes two lines, so the button is never pushed off. */
        line-height: 1.15;
        text-wrap: balance;
        margin-bottom: 0;
        padding-right: 0;
    }
    :global(.plaque-trigger) .cache-popover-title {
        font-size: 1.2rem;
        padding-left: 0;
    }
    .cache-popover-title-stack {
        display: flex;
        flex-direction: column;
        line-height: 1;
    }
    .cache-popover-title-stack small {
        font-family: var(--rt-font-body, inherit);
        font-size: 0.8rem;
        font-weight: 600;
        color: #8f9a7a;
        text-transform: none;
        letter-spacing: 0;
    }
    .cache-popover-kicker {
        padding-left: 5px;
        font-family: var(--rt-font-display);
        font-size: 1.25rem;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--rust);
    }

    /* No title: the OK chip still parks
       top-right instead of drifting left as the row's only child. */
    .cache-popover-ok:only-child {
        margin-left: auto;
    }

    .cache-popover-ok {
        flex-shrink: 0;
        padding: 0.46rem 1.35rem;
        border-radius: 0.7rem;
        font-family: inherit;
        font-size: 1.1rem;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
    }

    .cache-popover-body {
        min-width: 14rem;
    }

    /* No title/confirm header above the body to reserve space for the
       absolute-positioned ✕, so the first child would collide with it. */
    .cache-popover-body--under-x {
        padding-top: 1.25rem;
    }

    .cache-popover-body :global(label),
    .cache-popover-body :global([class*="-label"]) {
        flex-shrink: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .cache-popover-body :global(input) {
        flex-shrink: 1;
        min-width: 0;
    }

    .cache-popover-body :global(input[type="text"]),
    .cache-popover-body :global(input[type="number"]) {
        height: 3rem;
        font-size: 1.75rem;
        padding: 0 0.75rem;
        border-radius: 0.5rem;
        border: 1px solid rgba(255, 255, 255, 0.25);
        /* Solid, not translucent — the input stays opaque even though the
           card around it is glass. */
        background: var(--rt-bg-input-alt);
        color: var(--rt-fg);
        text-align: center;
        caret-color: var(--rt-yellow);
    }

    .cache-popover-body :global(input[type="text"]:focus),
    .cache-popover-body :global(input[type="number"]:focus),
    .cache-popover-body :global(textarea:focus) {
        outline: none;
        border-color: var(--rt-yellow);
        box-shadow: 0 0 4px rgba(255, 215, 0, 0.4);
    }

    .cache-popover-body :global(textarea) {
        min-height: 100px;
        font-size: 1.75rem;
        font-family: inherit;
        line-height: 1.15;
        padding: 0.5rem 0.75rem;
        border-radius: 0.5rem;
        border: 1px solid rgba(255, 255, 255, 0.25);
        background: var(--rt-bg-input-alt);
        color: var(--rt-fg);
        text-align: center;
        caret-color: var(--rt-yellow);
        resize: none;
        overflow-wrap: anywhere;
    }

    .cache-popover-body :global(textarea::placeholder),
    .cache-popover-body :global(input::placeholder) {
        color: rgba(255, 255, 255, 0.35);
    }
</style>
