// @vitest-environment happy-dom
import { afterEach, expect, it, vi } from "vitest";
import { fitCount } from "./fitLine";

// happy-dom lays nothing out, so this line is a model: a 100px line, the count 2.5px wide per px of font, the name
// 3.5px per px, its box whatever the count leaves.
const px = (e: HTMLElement, base: number) => parseFloat(e.style.fontSize) || base;

afterEach(() => vi.unstubAllGlobals());

// devReds on A1 West, a scrollbar showing: the count at its floor and "Interior spruce" still cut by a pixel.
it("once the count is at its floor, a whole name shrinks too rather than show '…'", async () => {
	const line = document.createElement("div");
	line.innerHTML = `<b data-whole>Interior spruce</b><span data-title>2,740</span>`;
	document.body.append(line);
	const name = line.querySelector<HTMLElement>("b")!, count = line.querySelector<HTMLElement>("[data-title]")!;
	const nameText = () => px(name, 18) * 3.5;
	const nameBox = () => 100 - px(count, 24) * 2.5;
	Object.defineProperties(name, {
		scrollWidth: { get: () => Math.ceil(nameText()) },
		clientWidth: { get: () => Math.floor(nameBox()) },
	});
	name.getBoundingClientRect = () => ({ width: nameBox() }) as DOMRect;
	vi.spyOn(document, "createRange").mockImplementation(() => ({ selectNodeContents() {}, getBoundingClientRect: () => ({ width: nameText() }) }) as unknown as Range);
	const sized = vi.fn();
	vi.stubGlobal("ResizeObserver", class { constructor(f: () => void) { sized.mockImplementation(f); } observe() { sized(); } disconnect() {} });
	vi.stubGlobal("getComputedStyle", (e: HTMLElement) => ({ fontSize: `${px(e, e === name ? 18 : 24)}px` }));
	Object.defineProperty(document, "fonts", { configurable: true, value: { ready: Promise.resolve() } });

	fitCount(line);
	await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

	expect(count.style.fontSize).toBe("16px");
	expect(nameText()).toBeLessThanOrEqual(nameBox());
	expect(px(name, 18)).toBeGreaterThanOrEqual(18 * 0.7);
});
