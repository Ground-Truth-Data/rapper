// @vitest-environment happy-dom
import { fireEvent, render } from "@testing-library/svelte";
import { describe, expect, it, vi } from "vitest";
import MadeBy from "./MadeBy.svelte";
import { ago } from "./ago";

const pete = { label: "Pete", color: "#c33", self: false, picked: true };
const at = new Date(Date.now() - 3 * 864e5).toISOString();

describe("MadeBy", () => {
	it("reads the maker, then how long ago, with a pen only once it was edited", () => {
		const made = render(MadeBy, { who: pete, at }).container;
		expect(made.querySelector(".id-pill")!.textContent).toBe("Pete");
		expect(made.querySelector("[data-when]")!.textContent).toBe(ago(at));
		expect(made.querySelector("[data-edited]")).toBeNull();
		expect(render(MadeBy, { who: pete, at, edited: true }).container.querySelector("[data-when] [data-edited]")).not.toBeNull();
	});

	it("a tap on the pill goes to the History only when someone else saved it too", async () => {
		const onMarks = vi.fn();
		const plain = render(MadeBy, { who: pete, at, onMarks }).container;
		expect(plain.querySelector("[data-marks]")).toBeNull();
		const edited = render(MadeBy, { who: pete, at, onMarks, editors: [{ ...pete, label: "Mary" }] }).container;
		await fireEvent.click(edited.querySelector("[data-marks]")!);
		expect(onMarks).toHaveBeenCalledTimes(1);
	});

	it("nobody and no time draws an empty row: no blank pill, no dash", () => {
		const c = render(MadeBy, {}).container;
		expect(c.querySelector(".id-pill")).toBeNull();
		expect(c.querySelector("[data-when]")).toBeNull();
	});
});
