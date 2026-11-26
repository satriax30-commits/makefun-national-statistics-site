# NusaStat — Portal Statistik Nusantara · Indonesia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/satriax30-commits/makefun-national-statistics-site/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/satriax30-commits/makefun-national-statistics-site/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

A working national statistics site for **Indonesia** — 283.5 million people, a US$ 1.40 trillion economy, 38 provinces — built as plain static files with no network requests, no framework and no images: every chart is hand-drawn SVG from the data.

## What is on the site

- **Dashboard** — 6 headline KPIs for the selected year (population, GDP, GDP per capita, growth, inflation, poverty), GDP growth line chart, sector donut, top provinces, latest official releases.
- **12 hash-routed pages** — Penduduk, Ekonomi, Kerja, Harga, Kesehatan, Pendidikan, Lingkungan, Perdagangan, Daerah, Data, Metodologi — every one reached by a link in the nav.
- **5+ charts drawn from real data** — GDP growth line, GDP nominal line, sector donut, province bars, inflation bars, CPI group bars, trade bars, age-structure donut.
- **Controls that work** — year picker (2020–2024) re-renders every KPI and chart; province search + sortable table columns; sector toggle (PDB vs pekerja); province metric toggle (penduduk / kemiskinan / PDRB per kapita); mobile menu.
- **Data & CSV** — the full annual indicator table and the 38-province table, each downloadable as a real CSV generated in the browser from the site's own data.
- **Every figure has a source and a year** — BPS, World Bank WDI, IMF WEO, Bank Indonesia, KLHK, Kementerian ESDM, Kemnaker; the Metodologi page lists the source of every indicator group.

## Run it

```sh
node serve.ts            # serves app/ on http://localhost:8080
```

Open `http://localhost:8080`, pick a year, open any page. No network is used.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, stdlib only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`. Two runs produce byte-identical output.

## Layout

- `app/index.html` — shell: header, nav, footer
- `app/style.css` — the whole visual identity (forest green + amber on cream)
- `app/data.js` — every figure, with source and year
- `app/charts.js` — line, bar, horizontal-bar and donut SVG builders
- `app/views.js` — one renderer per route
- `app/app.js` — hash router, controls, CSV downloads
- `screenshots/` — 4 real renders: home, economy, province data, phone home
