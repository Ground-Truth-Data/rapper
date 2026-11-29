// @vitest-environment happy-dom
import { cleanup, render } from "@testing-library/svelte";
import { createRawSnippet } from "svelte";
import { afterEach, expect, it } from "vitest";
import NestPill, { depthColor } from "./NestPill.svelte";
import Still from "./NestPill.still.fixture.svelte";

afterEach(cleanup);

const children = createRawSnippet(() => ({ render: () => `<span>Pl</span>` }));
const star = createRawSnippet(() => ({ render: () => `<span class="star">★</span>` }));
const go = () => {};

it("a bare right half opens its drawer with no chevron; its mark is the pill's own", () => {
	const { container: c } = render(NestPill, { children, values: star, ongo: go, ontoggle: go, bare: true });
	expect(c.querySelector(".np-end")).toBeNull();
	expect(c.querySelector(".star")).not.toBeNull();
	expect(c.querySelector<HTMLButtonElement>(".np-side")!.disabled).toBe(false);
	cleanup();
	const { container: d } = render(NestPill, { children, ongo: go });
	expect(d.querySelector(".np-go svg, .np-go *")).not.toBeNull();
});

const nums = createRawSnippet(() => ({ render: () => `<span class="nums">480</span>` }));
const glyphOnly = createRawSnippet(() => ({ render: () => `<svg class="g"></svg>` }));

it("every pill is two empty, named buttons, left folds and right opens; a side with nothing to do is disabled", () => {
	const taps: string[] = [];
	const { container: c } = render(NestPill, { children, values: nums, open: false, ontoggle: () => taps.push("fold"), ongo: () => taps.push("go") });
	const [fold, open] = [...c.querySelectorAll("button")];
	fold!.click();
	open!.click();
	expect(taps).toEqual(["fold", "go"]);
	for (const props of [{ children, values: nums, ontoggle: go, ongo: go }, { children, glyph: glyphOnly, ontoggle: go, ongo: null }, { children, ongo: go }, { children, detail: true }]) {
		cleanup();
		const { container: p } = render(NestPill, props);
		const buttons = [...p.querySelectorAll("button")];
		expect(buttons).toHaveLength(2);
		expect(buttons.every((b) => b.parentElement === p.querySelector(".np-content")!.parentElement)).toBe(true);
		expect(buttons.every((b) => b.childNodes.length === 0 && (b.getAttribute("aria-label") || b.getAttribute("aria-labelledby")))).toBe(true);
		expect(buttons.map((b) => b.disabled)).toEqual([!props.ontoggle, !props.ongo]);
	}
});

it("a one-action pill is one button to a screen reader or a role query: the dead half is hidden", () => {
	for (const props of [{ children, ontoggle: go, ongo: null }, { children, ongo: go }]) {
		const { getAllByRole } = render(NestPill, props);
		expect(getAllByRole("button")).toHaveLength(1);
		expect(getAllByRole("button")[0]!.disabled).toBe(false);
		cleanup();
	}
});

it("a control the pill holds sits in the content layer and alone takes taps there", () => {
	const field = createRawSnippet(() => ({ render: () => `<input class="count" />` }));
	const { container: c } = render(NestPill, { children, steel: true, ontoggle: go, ongo: go, control: field });
	expect(c.querySelector(".np-content input.count")).not.toBeNull();
	expect(c.querySelector("button *")).toBeNull();
});

it("a fold with no chevron still says whether it is open", () => {
	for (const expanded of [true, false]) {
		const { container: c } = render(NestPill, { children, steel: true, expanded, ontoggle: go, ongo: go });
		expect(c.querySelector(".np-main")!.getAttribute("aria-expanded")).toBe(String(expanded));
		expect(c.querySelector(".np-fold")).toBeNull();
		cleanup();
	}
});

it("each nesting depth has its own colour, down to the fifth: white, gold, rust, sage, dusk plum", () => {
	const five = [1, 2, 3, 4, 5].map(depthColor);
	expect(new Set(five).size).toBe(5);
});

it("a chip inside follows the pill when its right half gains or loses a job", async () => {
	const { container: c, rerender } = render(Still, { ongo: undefined });
	const chip = () => c.querySelector(".rt-shared")!;
	expect(chip().getAttribute("role")).toBe("button");
	await rerender({ ongo: go });
	expect(chip().getAttribute("role")).toBeNull();
	await rerender({ ongo: undefined });
	expect(chip().getAttribute("role")).toBe("button");
});
