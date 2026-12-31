// @vitest-environment happy-dom
import { cleanup, render } from "@testing-library/svelte";
import { afterEach, expect, it } from "vitest";
import ConfirmedDiamond from "./ConfirmedDiamond.svelte";

afterEach(cleanup);

it("draws each kind in its own art", () => {
	const drawn = (["iceBlue", "darkRose", "grey", "vert"] as const).map((art) => {
		const src = render(ConfirmedDiamond, { art, size: 12 }).getByRole("img").getAttribute("src");
		cleanup();
		return src;
	});
	expect(new Set(drawn).size).toBe(4);
});
