/** A pill list's side chevron normally opens a drawer, so one that leaves the page asks first: the first tap arms
 *  "go to <place>?" inside the pill, a second goes, a tap anywhere else or Escape cancels. A button pressed to go
 *  somewhere (a header's see-on-map eye) never asks (Chris, 29 Nov 2026). No popup: it draws over the control. */

import { m } from "$parent/src/lib/paraglide/messages";

/** `on`: which taps inside it leave (any button or link). `face`: the ancestor of the tapped one to draw in. */
export type Leave = { place: string; icon: string; on?: string; face?: string };

/** Null: the control has nowhere to go just now, and taps pass. */
export function leaveConfirm(node: HTMLElement, opts: Leave | null) {
	let armed: HTMLElement | null = null;
	let going = false;
	let face: HTMLElement | null = null;

	const disarm = () => {
		armed = null;
		face?.remove();
		face = null;
	};
	const arm = (target: HTMLElement, opts: Leave) => {
		armed = target;
		const host = opts.face ? target.closest<HTMLElement>(opts.face)! : target;
		face = document.createElement("span");
		face.className = "gc-leave";
		face.setAttribute("role", "status");
		const icon = face.appendChild(document.createElement("img"));
		icon.src = opts.icon;
		icon.alt = "";
		const words = face.appendChild(document.createElement("span"));
		words.className = "gc-leave__words";
		words.textContent = m.gc_leave_go({ place: opts.place.toLocaleLowerCase() });
		// An icon button is too narrow for the words: it keeps the destination's icon and a "?".
		const ask = face.appendChild(document.createElement("span"));
		ask.className = "gc-leave__ask";
		ask.setAttribute("aria-hidden", "true");
		ask.textContent = "?";
		if (getComputedStyle(host).position === "static") host.style.position = "relative";
		host.append(face);
	};

	const onClick = (e: MouseEvent) => {
		if (going || !opts) return;
		const target = (e.target as Element).closest<HTMLElement>(opts.on ?? "a[href], button");
		if (!armed && (!target || !node.contains(target))) return;
		const go = armed;
		if (go === target) return disarm();
		e.preventDefault();
		e.stopImmediatePropagation();
		if (!go) return arm(target!, opts);
		// The face covers the whole control: a second tap anywhere on it goes.
		disarm();
		going = true;
		go.click();
		going = false;
	};
	const onOutside = (e: PointerEvent) => {
		if (armed && !node.contains(e.target as Node)) disarm();
	};
	const onKey = (e: KeyboardEvent) => {
		if (armed && e.key === "Escape") disarm();
	};

	node.addEventListener("click", onClick, true);
	document.addEventListener("pointerdown", onOutside, true);
	document.addEventListener("keydown", onKey);
	return {
		update(next: Leave | null) {
			opts = next;
			if (!next) disarm();
		},
		destroy() {
			disarm();
			node.removeEventListener("click", onClick, true);
			document.removeEventListener("pointerdown", onOutside, true);
			document.removeEventListener("keydown", onKey);
		},
	};
}
