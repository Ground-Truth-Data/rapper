// @vitest-environment happy-dom
import { cleanup, render } from "@testing-library/svelte";
import { afterEach, expect, it } from "vitest";
import PeopleGrid from "./PeopleGrid.svelte";

afterEach(cleanup);

const who = (label: string) => ({ key: label, label, color: "#abc", self: false, picked: true });
const names = (c: HTMLElement, role: string) => [...c.querySelectorAll(`[data-role=${role}] .id-pill`)].map((p) => p.getAttribute("title"));

it("names everyone in each role once, and both roles even for the same person", () => {
	const { container } = render(PeopleGrid, { surveyors: [who("Carlie"), who("Carlie")], planters: [who("Carlie"), who("Pete"), who("Pete")], words: { surveyor: "s", planter: "p" } });
	expect(names(container, "surveyor")).toEqual(["Carlie"]);
	expect(names(container, "planter")).toEqual(["Carlie", "Pete"]);
});

// The survey drawer is where a row's overflowing crew reads in full: the row shows a count, this lists them.
it("lists every planter however many, each once as their own pill under their own name, in the order given", () => {
	const crew = ["Ann", "Bo", "Cy", "Di", "Ed", "Flo", "Gus", "Ann", "Bo"].map(who);
	const { container } = render(PeopleGrid, { surveyors: [who("Carlie")], planters: crew, words: { surveyor: "s", planter: "p" } });
	expect(names(container, "planter")).toEqual(["Ann", "Bo", "Cy", "Di", "Ed", "Flo", "Gus"]);
	expect(container.querySelectorAll("[data-role=planter] > :not(.id-pill)")).toHaveLength(0);
});

it("two planters sharing a name are two people, and a long name is kept whole", () => {
	const twin = { ...who("Sam"), key: "sam-2" };
	const long = who("Bartholomew-Featherstonehaugh");
	const { container } = render(PeopleGrid, { surveyors: [who("Carlie")], planters: [who("Sam"), twin, long], words: { surveyor: "s", planter: "p" } });
	expect(names(container, "planter")).toEqual(["Sam", "Sam", "Bartholomew-Featherstonehaugh"]);
});

it("a survey with no planter lists no planter", () => {
	const { container } = render(PeopleGrid, { surveyors: [who("Carlie")], planters: [], words: { surveyor: "s", planter: "p" } });
	expect(container.querySelectorAll("[data-role=planter] .id-pill")).toHaveLength(0);
	expect(names(container, "surveyor")).toEqual(["Carlie"]);
});
