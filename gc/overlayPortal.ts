// Moves a node out of a clipped/scaled/low-z ancestor so full-screen overlays
// float free at top z-index. Targets the dt-web phone frame
// (`.mobile-preview-frame`, `contain: layout`) when it exists, else the app's
// root, which on a real phone fills the viewport as <body> does. Never beside
// the root: Svelte hears clicks there, and outside it SvelteKit follows a link
// before the link's own onclick can stop it.
// Measure an overlay against this, not the element it points at: the app shell inside it wears its own zoom.
export const overlayHome = (): HTMLElement =>
	document.querySelector<HTMLElement>(".mobile-preview-frame")
		?? document.querySelector<HTMLElement>("[data-app-root]") ?? document.body;

export function overlayPortal(node: HTMLElement) {
	const host = overlayHome();
	// A moved node drops focus, and children focus before this runs.
	const focused = document.activeElement;
	host.appendChild(node);
	// No scroll: an overlay opens at its top, never shoved to its field.
	if (focused instanceof HTMLElement && node.contains(focused)) focused.focus({ preventScroll: true });
	return { destroy: () => node.remove() };
}

// NOT the same as components/intro/portal.ts, which portals to <body> to
// ESCAPE the frame's transform. This one deliberately portals INTO the
// frame. Opposite targets, opposite reasons — do not merge them.
