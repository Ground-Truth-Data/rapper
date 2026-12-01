// @vitest-environment happy-dom
import { cleanup, render } from "@testing-library/svelte";
import { afterEach, expect, it } from "vitest";
import ConfirmedDiamond from "./ConfirmedDiamond.svelte";

afterEach(cleanup);

it("shows the confirmed diamond, and the muted one once the delivery is done", () => {
	const rose = render(ConfirmedDiamond).getByRole("img");
	expect(rose.classList.contains("muted")).toBe(false);
	cleanup();
	const grey = render(ConfirmedDiamond, { muted: true, art: "vert", tone: "dark", size: 12 }).getByRole("img");
	expect(grey.classList.contains("muted")).toBe(true);
});

it("fill paints the art's shape; far and plain draw their own art", () => {
	expect(render(ConfirmedDiamond, { fill: "var(--palette-sky)" }).getByRole("img").classList.contains("painted")).toBe(true);
	cleanup();
	const far = render(ConfirmedDiamond, { far: true }).getByRole("img").getAttribute("src");
	cleanup();
	const plain = render(ConfirmedDiamond).getByRole("img").getAttribute("src");
	expect(far).toBeTruthy();
	expect(far).not.toBe(plain);
});
