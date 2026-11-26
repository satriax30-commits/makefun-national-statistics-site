// NusaStat application shell: hash routing, header controls (year picker,
// search, sorting, metric toggles) and the CSV downloads. All state lives in
// one object; every control re-renders the current route from data.js.

import { YEARS, ANNUAL, PROVINCES } from "./data.js";
import { ROUTES } from "./views.js";

const state = {
  year: 2024,
  query: "",
  sortKey: "pop",
  sortDir: -1,
  provMetric: "pop",
  sectorMode: "gdp",
};

const NAV = [
  ["", "Beranda"],
  ["penduduk", "Penduduk"],
  ["ekonomi", "Ekonomi"],
  ["kerja", "Kerja"],
  ["harga", "Harga"],
  ["kesehatan", "Kesehatan"],
  ["pendidikan", "Pendidikan"],
  ["lingkungan", "Lingkungan"],
  ["perdagangan", "Perdagangan"],
  ["daerah", "Daerah"],
  ["data", "Data"],
  ["metodologi", "Metodologi"],
];

function routeName() {
  const hash = window.location.hash || "#/";
  const name = hash.replace(/^#\/?/, "").split("/")[0];
  return ROUTES[name] ? name : "";
}

function renderNav(active) {
  return NAV.map(([slug, label]) =>
    '<a href="#/' + slug + '" class="' + (slug === active ? "on" : "") + '" aria-current="' + (slug === active ? "page" : "false") + '">' + label + "</a>"
  ).join("");
}

function render() {
  const name = routeName();
  const view = ROUTES[name];
  document.getElementById("nav-inner").innerHTML = renderNav(name);
  document.getElementById("page").innerHTML = view(state);
  wirePage();
  window.scrollTo(0, 0);
}

function wirePage() {
  const search = document.getElementById("prov-search");
  if (search) {
    search.addEventListener("input", (e) => {
      state.query = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const again = document.getElementById("prov-search");
      if (again) { again.focus(); again.setSelectionRange(pos, pos); }
    });
  }
  document.querySelectorAll("[data-sort]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-sort");
      if (state.sortKey === key) state.sortDir = -state.sortDir;
      else { state.sortKey = key; state.sortDir = key === "name" ? 1 : -1; }
      render();
    });
  });
  document.querySelectorAll("[data-prov-metric]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.provMetric = btn.getAttribute("data-prov-metric");
      render();
    });
  });
  document.querySelectorAll("[data-sector-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.sectorMode = btn.getAttribute("data-sector-mode");
      render();
    });
  });
  const dlAnnual = document.getElementById("dl-annual");
  if (dlAnnual) dlAnnual.addEventListener("click", downloadAnnualCsv);
  const dlProv = document.getElementById("dl-prov");
  if (dlProv) dlProv.addEventListener("click", downloadProvinceCsv);
}

function downloadCsv(filename, text) {
  const blob = new Blob([text], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function downloadAnnualCsv() {
  const head = "tahun,penduduk_juta,pdb_rp_triliun,pdb_usd_miliar,pdb_per_kapita_usd,pertumbuhan_persen,inflasi_persen,pengangguran_persen,kemiskinan_persen\n";
  const body = YEARS.map((y) => {
    const a = ANNUAL[y];
    return [y, a.pop, a.gdpRp, a.gdpUsd, a.gdpPcUsd, a.growth, a.infl, a.unemp, a.poverty].join(",");
  }).join("\n");
  downloadCsv("nusastat-indikator-tahunan-2020-2024.csv", head + body + "\n");
}

function downloadProvinceCsv() {
  const head = "provinsi,penduduk_juta,kemiskinan_persen,pdrb_per_kapita_rp_juta,pengangguran_persen\n";
  const body = PROVINCES.map((p) => [p.name, p.pop, p.poverty, p.gdpPc, p.unemp].join(",")).join("\n");
  downloadCsv("nusastat-provinsi-2024.csv", head + body + "\n");
}

// Header: year picker + mobile menu toggle.
function buildYearPicker() {
  const sel = document.getElementById("year-picker");
  sel.innerHTML = YEARS.map((y) => '<option value="' + y + '"' + (y === state.year ? " selected" : "") + ">" + y + "</option>").join("");
  sel.addEventListener("change", () => {
    state.year = Number(sel.value);
    render();
  });
}

document.getElementById("menu-btn").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("open");
});
document.getElementById("nav").addEventListener("click", (e) => {
  if (e.target.tagName === "A") document.getElementById("nav").classList.remove("open");
});

buildYearPicker();
window.addEventListener("hashchange", render);
render();
