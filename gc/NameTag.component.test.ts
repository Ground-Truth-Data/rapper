// @vitest-environment happy-dom
// The item's icon sits beside the name plaque, outside it on the left; the meta line runs full width beneath both.
import { render } from "@testing-library/svelte";
import { createRawSnippet } from "svelte";
import { expect, it } from "vitest";
import NameTag from "./NameTag.svelte";

// NameTag re-fits the name once fonts load; rapper's own run has no document.fonts.
Object.defineProperty(document, "fonts", { configurable: true, value: { ready: Promise.resolve() } });

it("puts the icon outside the plaque, on its left", () => {
	const art = createRawSnippet(() => ({ render: () => `<img src="x.webp" alt="" />` }));
	const { container } = render(NameTag, { name: "Pickerel point", at: "2026-11-22T12:00:00Z", art });
	const plaque = container.querySelector(".plaque--name-tag")!;
	const icon = container.querySelector(".name-tag-art")!;
	expect(plaque.contains(icon), "not inside the grey plaque").toBe(false);
	expect(icon.nextElementSibling?.contains(plaque), "right before the plaque").toBe(true);
});

it("carries its owner and age inside the title, never on a line of their own", () => {
	const who = { label: "Carlie", color: "#c60", self: false, picked: true };
	const { container } = render(NameTag, { name: "Pickerel point", at: "2026-11-22T12:00:00Z", who });
	const plaque = container.querySelector(".plaque--name-tag")!;
	expect(plaque.querySelector<HTMLElement>(".id-pill")!.title).toBe("Carlie");
	expect(plaque.querySelector("[data-when]")).not.toBeNull();
	expect(container.querySelector(".name-tag-foot"), "nothing left to stand under it").toBeNull();
});
