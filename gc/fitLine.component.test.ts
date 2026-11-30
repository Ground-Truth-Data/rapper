// @vitest-environment happy-dom
import { afterEach, expect, it, vi } from "vitest";
import { fitCount } from "./fitLine";

// happy-dom lays nothing out, so this line is a model: a 100px line, the count 2.5px wide per px of font, the name
// `font.wide`px per px, its box whatever the count leaves.
const px = (e: HTMLElement, base: number) => parseFloat(e.style.fontSize) || base;
const frames = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

afterEach(() => vi.unstubAllGlobals());

// Each observer reports a box once when it starts watching it, then whenever `resize` says the box changed.
let watched: [Element, () => void][] = [];
const resize = (e: Element) => watched.filter(([t]) => t === e).forEach(([, f]) => f());

function line(font: { wide: number }, ready: Promise<unknown>, icon = { wide: 0 }) {
	watched = [];
	const el = document.createElement("div");
	el.innerHTML = `<b data-whole>Interior spruce</b><span data-title>2,740</span>`;
	document.body.append(el);
	const name = el.querySelector<HTMLElement>("b")!, count = el.querySelector<HTMLElement>("[data-title]")!;
	const nameText = () => px(name, 18) * font.wide;
	const nameBox = () => 100 - px(count, 24) * 2.5 - icon.wide;
	Object.defineProperties(name, {
		scrollWidth: { get: () => Math.ceil(nameText()) },
		clientWidth: { get: () => Math.floor(nameBox()) },
	});
	name.getBoundingClientRect = () => ({ width: nameBox() }) as DOMRect;
	vi.spyOn(document, "createRange").mockImplementation(() => ({ selectNodeContents() {}, getBoundingClientRect: () => ({ width: nameText() }) }) as unknown as Range);
	vi.stubGlobal(
		"ResizeObserver",
		class {
			constructor(private f: () => void) {}
			observe(t: Element) {
				if (watched.some(([e, f]) => e === t && f === this.f)) return;
				watched.push([t, this.f]);
				this.f();
			}
			disconnect() {}
		},
	);
	vi.stubGlobal("getComputedStyle", (e: HTMLElement) => ({ fontSize: `${px(e, e === name ? 18 : 24)}px` }));
	Object.defineProperty(document, "fonts", { configurable: true, value: { ready } });
	fitCount(el);
	return { name, count, fits: () => nameText() <= nameBox() };
}

// devReds on A1 West, a scrollbar showing: the count at its floor and "Interior spruce" still cut by a pixel.
it("once the count is at its floor, a whole name shrinks too rather than show '…'", async () => {
	const { name, count, fits } = line({ wide: 3.5 }, Promise.resolve());
	await frames();

	expect(count.style.fontSize).toBe("16px");
	expect(fits()).toBe(true);
	expect(px(name, 18)).toBeGreaterThanOrEqual(18 * 0.7);
});

// A webfont landing widens the text but not the line, so no observer fires; at 378px with a scrollbar this cut
// "calculated" on the block drawer.
it("fits again when a late webfont widens the name", async () => {
	const font = { wide: 3 };
	let landed!: () => void;
	const { fits } = line(font, new Promise<void>((r) => (landed = r)));
	await frames();
	font.wide = 3.5;
	landed();
	await frames();

	expect(fits()).toBe(true);
});

// The stage icons are `width: auto`: none until the image decodes, then 20px out of the name's room while the line
// keeps its width. At 378 that cut "prescribed" and "calculated" in the block drawer, 4 runs in 10.
it("fits again when an icon lands beside the name and the line keeps its width", async () => {
	const icon = { wide: 0 };
	const { name, fits } = line({ wide: 3 }, Promise.resolve(), icon);
	await frames();
	icon.wide = 20;
	resize(name);
	await frames();

	expect(fits()).toBe(true);
});
