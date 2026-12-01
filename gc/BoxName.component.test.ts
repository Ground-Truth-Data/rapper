// @vitest-environment happy-dom
import { cleanup, fireEvent, render } from "@testing-library/svelte";
import { afterEach, expect, it, vi } from "vitest";
import BoxName from "./BoxName.svelte";

afterEach(cleanup);

it("names a box as its species over its tag, a button that carries the caller's hooks when it has a job", async () => {
	const onclick = vi.fn();
	const { container } = render(BoxName, { species: "Fir", tag: "LOD-2", onclick, pressed: true, "data-tile": "k1" });
	const el = container.querySelector<HTMLButtonElement>("button[data-tile=k1]")!;
	expect(el.querySelector("[data-species]")!.textContent).toBe("Fir");
	expect(el.querySelector("[data-tag]")!.textContent).toBe("LOD-2");
	expect(el.getAttribute("aria-pressed")).toBe("true");
	await fireEvent.click(el);
	expect(onclick).toHaveBeenCalledOnce();
});

it("with no job it is no button, and a box with no tag draws no tag line", () => {
	const { container } = render(BoxName, { species: "Fir", "data-name": "" });
	expect(container.querySelector("button")).toBeNull();
	expect(container.querySelector("[data-name] [data-species]")!.textContent).toBe("Fir");
	expect(container.querySelector("[data-tag]")).toBeNull();
});

it("a disabled one takes no tap", async () => {
	const onclick = vi.fn();
	const { container } = render(BoxName, { species: "Fir", onclick, disabled: true });
	await fireEvent.click(container.querySelector("button")!);
	expect(onclick).not.toHaveBeenCalled();
});
