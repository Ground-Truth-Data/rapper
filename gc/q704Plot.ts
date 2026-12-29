// FS 704 plot arithmetic: the phone records the inputs, the dashboard re-derives from the same file.

// TODO: the booklet recommends a 5.64 m plot at ≤800 sph; already parameterised on `radius`.
export type PlotRadius = 3.99;
export const PLOT_RADIUS: PlotRadius = 3.99;

/** The target density (stems/ha) when a block or survey names none. */
export const DEFAULT_DENSITY = 1800;

/** The density to judge by: the stored target, or the default when none is stored (0 and null both mean none). */
export const targetDensity = (stored: number | null | undefined): number => stored || DEFAULT_DENSITY;

export function plotArea(radius: PlotRadius): number {
	return Math.PI * radius * radius;
}

/** Plots of this size in a hectare: the guide's whole 200, not 199.94. */
export function plotMultiplier(radius: PlotRadius): number {
	return Math.round(10000 / plotArea(radius));
}

export function maxSpots(density: number, radius: PlotRadius): number {
	return Math.round((density * plotArea(radius)) / 10000);
}

export type PlotInputs = {
	planted: number | null;
	plantableSpotsOverrideQty: number | null; // override down only
	// M frozen when the count was recorded; null = live-derive from the header's current M.
	plantableSpotsQty?: number | null;
	faults: string[];
};

export type PlotDerived = {
	spots: number;
	excess: number;
	unsat: number;
	satisfactory: number;
	valid: boolean;
};

// A row's own frozen plantableSpotsQty always beats M.
export function derivePlot(row: PlotInputs, M: number): PlotDerived {
	const planted = row.planted ?? 0;
	const cap = row.plantableSpotsQty ?? M;
	const spots = row.plantableSpotsOverrideQty ?? cap;
	const excess = Math.max(0, planted - spots);
	const unsat = row.faults.length;
	const satisfactory = planted - excess - unsat;
	const valid =
		satisfactory >= 0 &&
		spots >= 0 &&
		spots <= cap &&
		satisfactory + unsat + excess === planted;
	return { spots, excess, unsat, satisfactory, valid };
}

/** The share of full pay a quality % earns, before the charge for excess (BC FS 767, page 36). */
export function payPct(pq: number): number {
	const [earned, docked] = payTerms(pq);
	return Math.max(0, Math.min(100, earned - docked));
}

/** Pay is the first less the second, held between 0 and 100. */
export function payTerms(pq: number): [earned: number, docked: number] {
	const earned = pq * 1.08;
	return [earned, (100 - earned) ** 2 / 8];
}
