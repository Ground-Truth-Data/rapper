// @vitest-environment happy-dom
import { cleanup, render } from "@testing-library/svelte";
import { createRawSnippet } from "svelte";
import { afterEach, expect, it } from "vitest";
import NestPill, { depthColor } from "./NestPill.svelte";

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

it("every button holds what it acts on: the label folds, the values open", () => {
	const taps: string[] = [];
	const { container: c } = render(NestPill, { children, values: nums, open: false, ontoggle: () => taps.push("fold"), ongo: () => taps.push("go") });
	const buttons = [...c.querySelectorAll("button")];
	expect(buttons.every((b) => b.childElementCount > 0)).toBe(true);
	c.querySelector<HTMLElement>(".np-label")!.click();
	c.querySelector<HTMLElement>(".nums")!.click();
	expect(taps).toEqual(["fold", "go"]);
});

it("a control the pill holds sits beside its buttons, never in one", () => {
	const field = createRawSnippet(() => ({ render: () => `<input class="count" />` }));
	const { container: c } = render(NestPill, { children, steel: true, ontoggle: go, ongo: go, control: field });
	expect(c.querySelector("input.count")).not.toBeNull();
	expect(c.querySelector("button :is(input, select, textarea, a, button)")).toBeNull();
});

it("a pill that only folds is one button over all it draws, so a tap on any of it folds", () => {
	let taps = 0;
	const { container: c } = render(NestPill, { children, glyph: glyphOnly, values: nums, ontoggle: () => taps++, ongo: null });
	expect(c.querySelectorAll("button")).toHaveLength(1);
	c.querySelector<HTMLElement>(".np-label")!.click();
	c.querySelector<HTMLElement>(".nums")!.click();
	expect(taps).toBe(2);
});

it("a fold with no chevron still says whether it is open", () => {
	for (const expanded of [true, false]) {
		const { container: c } = render(NestPill, { children, steel: true, expanded, ontoggle: go, ongo: go });
		expect(c.querySelector(".np-main")!.getAttribute("aria-expanded")).toBe(String(expanded));
		expect(c.querySelector(".np-fold")).toBeNull();
		cleanup();
	}
});

it("each nesting depth has its own colour, down to the fifth: white, gold, rust, sage, bronze", () => {
	const five = [1, 2, 3, 4, 5].map(depthColor);
	expect(new Set(five).size).toBe(5);
});
