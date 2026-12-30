/** What the table and its tools say. English is the admin's; a table a planter opens hands in its own. */
export const ENGLISH = {
	columns: "Columns",
	showNone: "Show none",
	showAll: "Show all",
	copyLink: "Copy link",
	linkCopied: "Copied ✓",
	only: "only",
	tools: "Copy and export selected rows",
	copy: "Copy",
	copyAs: (format: string) => `Copy as ${format}`,
	copied: (rows: number) => `✓ copied ${rows}`,
	copyFailed: "✗ copy failed",
	export: "Export",
	exportAs: (format: string) => `Export ${format}`,
	exported: (rows: number) => `⬇ ${rows} rows`,
	allRows: (rows: number) => `all ${rows} rows`,
	width: "Table width",
	comfort: "Comfort",
	fit: "Fit",
	full: "Full",
};

export type TableWords = typeof ENGLISH;
