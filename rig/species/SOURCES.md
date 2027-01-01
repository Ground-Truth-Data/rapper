# Species data: sources

`species.csv` and `names/<lang>.tsv` are built by Get Cache's species scripts and never edited by hand.
`species.csv` is standard CSV: every cell quoted, a quote inside a cell doubled, no line break inside a cell.

**Order:** row order is display order. Parents keep the order of their sources. Under a parent, a starred species
comes first (lodgepole pine, white spruce), then the species seen most often in North America, then by the world's count: iNaturalist observation counts
(`/v1/observations/species_counts`, place 97394 for North America), fetched 14 Nov 2026. A species iNaturalist
has no observations of keeps its source order, last.

Every row's `source` column holds one or more of the keys below, `;`-separated. Downloaded 14 Nov 2026.

| Key | What it is | What was taken | Licence |
|---|---|---|---|
| `fao-fungi:food`, `fao-fungi:edible` | Boa, E. 2004. *Wild edible fungi: a global overview of their use and importance to people.* Non-Wood Forest Products 17. FAO, Rome. Annex 3, "A global list of wild fungi used as food, said to be edible or with medicinal properties". https://www.fao.org/4/y5489e/y5489e14.htm | Every name the annex marks `food` (a clear report of it being eaten) or `edible` (said to be). Names marked only `medicinal` are left out. Order of the parents: `food` first, then by the number of mentions in Annex 2 (country records). | FAO copyright; reuse terms not stated on the page |
| `inat-morchella` | iNaturalist, every active species under *Morchella* (taxon 56830). https://www.inaturalist.org/taxa/56830 | Species names only | iNaturalist taxonomy; no licence stated in the API |
| `fra` | FAO. 2026. *Global Forest Resources Assessment.* https://fra-data.fao.org/ . Accessed on 14 Nov 2026. Table 2b, growing stock composition, 2020 and 2025 cycles. | Each country's ten commonest native and five commonest introduced tree species. The `countries` column lists the ISO codes of the countries that named the species. The table ranks by standing volume in all forest, not by trees planted. | FAO open data; citation required as given |
| `retreever` | ReTreever's `SpeciesTable` (dev database), scraped from Tree-Nation's catalogue by Foundr in Sep 2026. | Scientific names. The `retreever` column holds that table's own ID, so the two join one to one. | Ours |
| `getcache` | The 200 trees Get Cache shipped on 14 Nov 2026 (commit 51a9b8a3, in a `seed.ts` since deleted), chosen by hand. | Their order (they lead the tree group) and their English names | Ours |
| `bc` | BC Ministry of Forests, *Tree species compendium index*. https://www2.gov.bc.ca/gov/content/industry/forestry/managing-our-forest-resources/silviculture/stocking-standards/tree-species-compendium-index . Accessed on 27 Nov 2026. | Its Latin names (Get Cache's `scripts/species/bcCodes.tsv`, rows `compendium`), so every tree a BC planter is asked for is listed. Its codes are the `code` column, below. | Province of British Columbia |
| `drawn` | Species Get Cache has an approved drawing of that no source above listed (Get Cache's `scripts/species/drawn.tsv`), added 2 Jan 2027. | Their English names. On that day they were slotted in by the order rule above, with every older row left in place, and the genera new with them went last among the trees. | Ours |
| `gbif-genus` | A genus row, parent of the species under it. | | |
| `made` | A parent people say that GBIF has no record for; its id is `name:<slug>`, fixed for life, and its rank is `group`. Aspen: *Populus tremuloides* and *P. tremula*. Black morel and Yellow morel: *Morchella* sect. Distantes and sect. Morchella, as listed in Wikipedia's "Morchella" article after Richard et al. 2015 (`scripts/species/morelSections.json`). A species in none of them stays under its genus. Also a species GBIF has no row for, under its genus: Hybrid spruce (BC's SX, *Picea engelmannii × glauca*), Interior spruce (what BC planters call that hybrid) and Alaska birch (BC's EA, *Betula neoalaskana*, which GBIF lumps into *B. pendula*), Amur maple (*Acer ginnala*, lumped into *A. tataricum*) and White-pored chicken of the woods (*Laetiporus cincinnatus*, lumped into *L. sulphureus*). | | Wikipedia text CC BY-SA 4.0; only the grouping is used |

**Codes** (the `code` column): BC Ministry of Forests tree species codes, written by Get Cache's
`scripts/species/bcCodes.mjs` from its `bcCodes.tsv`, fetched 27 Nov 2026. `compendium` rows: the Tree species
compendium index (code, common and Latin name),
https://www2.gov.bc.ca/gov/content/industry/forestry/managing-our-forest-resources/silviculture/stocking-standards/tree-species-compendium-index
, matched on the Latin name (Tamarack on its name: the page spells *Larix laricana*). `seedcentre` rows: the Tree
Seed Centre's species codes,
https://www2.gov.bc.ca/gov/content/industry/forestry/managing-our-forest-resources/tree-seed/tree-seed-centre/seed-testing/codes
, matched on the common name, for species the compendium lacks (SX is its "Spruce Hybrid"). Codes are written in
capitals, as the Seed Centre prints them. Codes longer than three letters are left out: the page says they are
for shrubs and herbs. A species neither page lists has no code.

**IDs and scientific names:** GBIF Backbone Taxonomy (GBIF Secretariat, dataset
`d7dddbf4-2cf0-4f39-9b2a-bb099caae36c`, CC BY 4.0). `gbif:<n>` is the backbone key of the accepted species or
genus. A name a source spells differently, or that has since been renamed, is in `listedAs`.

**Names** (`names/<lang>.tsv`, and the English `common` column where we wrote none ourselves): `inat` is
iNaturalist's first-placed name in that language; `gbif` is the name most GBIF checklists agree on, used only for a
language iNaturalist lacks. GBIF vernacular names come from many checklists with their own licences (mostly CC BY
or CC0). The file name is the language code: two letters where one exists, iNaturalist's `zh` for traditional and
`zh-CN` for simplified Chinese.
