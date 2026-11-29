// @vitest-environment happy-dom
import { afterEach, expect, it, vi } from "vitest";
import { leaveConfirm } from "./leaveConfirm";

afterEach(() => document.body.replaceChildren());

const control = () => {
	const go = vi.fn();
	const node = document.body.appendChild(document.createElement("div"));
	const btn = node.appendChild(document.createElement("button"));
	btn.addEventListener("click", go);
	const action = leaveConfirm(node, { place: "Stats", icon: "/stats.webp" });
	return { go, node, btn, action };
};

it("a first tap arms the confirm in place; a second tap goes", () => {
	const { go, node, btn } = control();
	btn.click();
	expect(go).not.toHaveBeenCalled();
	expect(node.querySelector(".gc-leave")?.textContent).toContain("go to stats?");
	expect(node.querySelector<HTMLImageElement>(".gc-leave img")?.getAttribute("src")).toBe("/stats.webp");
	btn.click();
	expect(go).toHaveBeenCalledTimes(1);
	expect(node.querySelector(".gc-leave")).toBeNull();
});

it("a tap anywhere else, or Escape, cancels: the next tap only arms again", () => {
	const { go, node, btn } = control();
	btn.click();
	document.body.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
	expect(node.querySelector(".gc-leave")).toBeNull();
	btn.click();
	expect(go).not.toHaveBeenCalled();
	document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
	expect(node.querySelector(".gc-leave")).toBeNull();
	btn.click();
	expect(go).not.toHaveBeenCalled();
});

it("a link's first tap does not follow it", () => {
	const node = document.body.appendChild(document.createElement("div"));
	const a = node.appendChild(document.createElement("a"));
	a.href = "/app/stats";
	leaveConfirm(node, { place: "Stats", icon: "/stats.webp" });
	const first = new MouseEvent("click", { bubbles: true, cancelable: true });
	a.dispatchEvent(first);
	expect(first.defaultPrevented).toBe(true);
	const second = new MouseEvent("click", { bubbles: true, cancelable: true });
	a.dispatchEvent(second);
	expect(second.defaultPrevented).toBe(false);
});

it("a tap on a part the selector leaves out is not held", () => {
	const node = document.body.appendChild(document.createElement("div"));
	const fold = node.appendChild(document.createElement("button"));
	const go = node.appendChild(document.createElement("button"));
	go.className = "go";
	const folded = vi.fn();
	fold.addEventListener("click", folded);
	leaveConfirm(node, { place: "Stats", icon: "/stats.webp", on: ".go" });
	fold.click();
	expect(folded).toHaveBeenCalledTimes(1);
	expect(node.querySelector(".gc-leave")).toBeNull();
});
