// @vitest-environment happy-dom
// The popover closes on Escape, on a tap on the backdrop (never on the card),
// and on its × or confirm button; a drawer closes from its handle on a tap or
// an upward swipe, and an input-free popover parks above its anchor.
import { cleanup, render } from "@testing-library/svelte";
import { createRawSnippet, flushSync } from "svelte";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import InputPopover from "./InputPopover.svelte";

const body = createRawSnippet(() => ({ render: () => `<p class="inside">body</p>` }));
const root = () => document.querySelector<HTMLElement>(".cache-popover-root")!;
const press = (el: Element, type: string, init: PointerEventInit = {}) => el.dispatchEvent(new PointerEvent(type, { bubbles: true, ...init }));
// happy-dom's Animation throws on cancel; the transitions are not what is under test.
const realAnimate = Element.prototype.animate;
beforeEach(() => {
	Element.prototype.animate = (() => ({ cancel() {}, finish() {}, play() {}, pause() {}, onfinish: null, currentTime: 0 })) as never;
});
afterEach(() => {
	Element.prototype.animate = realAnimate;
	cleanup();
	document.body.innerHTML = "";
});

describe("InputPopover", () => {
	it("closes on Escape, the backdrop and the ×, but not on a tap inside the card", () => {
		const onClose = vi.fn();
		render(InputPopover, { onClose, title: "Name", width: "300px", children: body });
		flushSync();
		expect(root().querySelector(".cache-popover-title")!.textContent).toBe("Name");
		press(root().querySelector(".inside")!, "pointerdown");
		expect(onClose).not.toHaveBeenCalled();
		press(root(), "pointerdown");
		window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
		window.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
		root().querySelector<HTMLButtonElement>(".cache-popover-close")!.click();
		expect(onClose).toHaveBeenCalledTimes(3);
	});

	it("shows an inline header with a confirm button that calls onConfirm", () => {
		const onClose = vi.fn();
		const onConfirm = vi.fn();
		render(InputPopover, { onClose, onConfirm, title: "Box", subtitle: "12 trays", titleSrc: "/box.webp", confirmLabel: "Done", big: true, children: body });
		flushSync();
		expect(root().querySelector(".cache-popover-title-stack")!.textContent).toBe("Box12 trays");
		expect(root().querySelector("img")!.getAttribute("src")).toBe("/box.webp");
		expect(root().querySelector(".cache-popover-header--big")).not.toBeNull();
		expect(root().querySelector(".cache-popover-close")).toBeNull();
		root().querySelector<HTMLButtonElement>(".cache-popover-ok")!.click();
		expect(onConfirm).toHaveBeenCalledTimes(1);
		expect(onClose).not.toHaveBeenCalled();
	});

	it("shows a kicker when there is no title, and confirm falls back to onClose", () => {
		const onClose = vi.fn();
		render(InputPopover, { onClose, kicker: "PLOT", confirmLabel: "OK", clearBackdrop: true, top: "40px", children: body });
		flushSync();
		expect(root().querySelector(".cache-popover-kicker")!.textContent).toBe("PLOT");
		expect(root().classList.contains("cache-popover-root--clear")).toBe(true);
		expect(root().style.paddingTop).toBe("40px");
		root().querySelector<HTMLButtonElement>(".cache-popover-ok")!.click();
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it("as a drawer, closes from the handle on a tap, a swipe up or the keyboard, never a drag down", () => {
		const onClose = vi.fn();
		render(InputPopover, { onClose, drawer: true, children: body });
		flushSync();
		expect(root().classList.contains("cache-popover-root--drawer")).toBe(true);
		const handle = root().querySelector<HTMLButtonElement>(".cache-drawer-handle")!;
		handle.setPointerCapture = () => {};
		const click = () => handle.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 1 }));
		press(handle, "pointerdown", { clientY: 100 });
		press(handle, "pointerup", { clientY: 160 });
		click();
		expect(onClose, "a drag down, and the click a mouse sends after it").not.toHaveBeenCalled();
		press(handle, "pointerdown", { clientY: 100 });
		press(handle, "pointerup", { clientY: 60 });
		expect(onClose, "a swipe up: a finger that moved gets no click").toHaveBeenCalledTimes(1);
		press(handle, "pointerdown", { clientY: 100 });
		press(handle, "pointerup", { clientY: 102 });
		expect(onClose, "a tap's pointerup leaves the drawer for its click, or the click lands on what lies beneath").toHaveBeenCalledTimes(1);
		click();
		expect(onClose).toHaveBeenCalledTimes(2);
		handle.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 0 }));
		expect(onClose, "the keyboard").toHaveBeenCalledTimes(3);
	});

	it("parks above an anchor's bottom edge, or outside its top", () => {
		const anchor = document.createElement("div");
		anchor.getBoundingClientRect = () => ({ top: 500, bottom: 700, left: 0, right: 400, width: 400, height: 200, x: 0, y: 500, toJSON: () => ({}) });
		const rect = HTMLElement.prototype.getBoundingClientRect;
		HTMLElement.prototype.getBoundingClientRect = function () {
			return this.classList?.contains("cache-popover-root") ? ({ ...rect.call(this), bottom: 844 }) : rect.call(this);
		};
		render(InputPopover, { onClose: () => {}, anchorBottomEl: anchor, children: body });
		flushSync();
		expect(root().classList.contains("cache-popover-root--anchored")).toBe(true);
		expect(root().style.paddingBottom).toBe("154px");
		cleanup();
		render(InputPopover, { onClose: () => {}, anchorBottomEl: anchor, anchorEdge: "top", children: body });
		flushSync();
		expect(root().style.paddingBottom).toBe("354px");
		HTMLElement.prototype.getBoundingClientRect = rect;
	});
});
