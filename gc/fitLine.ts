// A list row is two lines. These fit each line to its width by measuring it, as attachments.

// Fits again when the line is resized, when what it holds changes (a name or a place lands late) and when fonts load.
const refit = (el: HTMLElement, fit: () => void) => {
	// On the next frame: fitting inside the observer's own callback resizes what it watches, which the
	// browser reports as a "ResizeObserver loop" error.
	const sized = new ResizeObserver(() => requestAnimationFrame(fit));
	const filled = new MutationObserver(fit);
	sized.observe(el);
	filled.observe(el, { childList: true, subtree: true, characterData: true });
	// A webfont landing widens the text without resizing the line.
	void document.fonts.ready.then(() => requestAnimationFrame(fit));
	return () => (sized.disconnect(), filled.disconnect());
};

/** The second line is one line and nothing on it is cut. What does not fit whole gives way: the place
 *  (`[data-place]`, fullest first) steps down to its next shorter form, planters (`[data-role=planter]`) are left
 *  off last first and `[data-planter-count]` then shows, and the measure (`[data-rest]`) goes last. */
export function fitLine(line: HTMLElement) {
	return refit(line, () => {
		const over = () => line.scrollWidth > line.clientWidth;
		const all = (sel: string) => [...line.querySelectorAll<HTMLElement>(sel)];
		const places = all("[data-place]");
		const pills = all("[data-role=planter]");
		const rest = all("[data-rest]");
		for (const e of [...pills, ...rest]) e.hidden = false;
		places.forEach((p, i) => (p.hidden = i > 0));
		for (let i = 0; i < places.length && over(); i++) {
			places[i]!.hidden = true;
			if (places[i + 1]) places[i + 1]!.hidden = false;
		}
		let shown = pills.length;
		while (shown > 0 && over()) pills[--shown]!.hidden = true;
		for (const e of rest) e.hidden = over();
		const count = line.querySelector<HTMLElement>("[data-planter-count]");
		if (count) count.hidden = shown === pills.length;
	});
}

// scrollWidth rounds, so a word half a pixel too wide still reads as fitting while it shows "…". An ellipsis does
// not change layout, so the text's own box still has its whole width.
const textWidth = (e: HTMLElement) => {
	const r = document.createRange();
	r.selectNodeContents(e);
	return r.getBoundingClientRect().width;
};
const cut = (e: HTMLElement) => e.scrollWidth > e.clientWidth || textWidth(e) > e.getBoundingClientRect().width;

/** The `[data-title]` inside shrinks, down to 70%, while `over` holds. */
const shrink = (line: HTMLElement, over: (title: HTMLElement) => boolean) => {
	const title = line.querySelector<HTMLElement>("[data-title]");
	if (!title) return;
	return refit(line, () => {
		title.style.fontSize = "";
		let px = Math.floor(parseFloat(getComputedStyle(title).fontSize));
		const floor = px * 0.7;
		while (px > floor && over(title)) title.style.fontSize = `${--px}px`;
	});
};

/** The count (`[data-title]`) shrinks before any `[data-whole]` beside it is cut with "…". */
export const fitCount = (line: HTMLElement) => shrink(line, () => [...line.querySelectorAll<HTMLElement>("[data-whole]")].some(cut));

/** The `[data-title]` shrinks to fit beside its count. Past 70% it is cut: the drawer and the row's label still say
 *  the whole name. */
export const fitTitle = (line: HTMLElement) => shrink(line, cut);
