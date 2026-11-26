// NusaStat view renderers: one function per hash route. Each returns the
// HTML for its page; app.js mounts it, wires the controls and re-renders
// when the year, province, search or sort state changes.

import { YEARS, ANNUAL, ANNUAL_SOURCE, SECTORS, JOBS_BY_SECTOR, AGE_GROUPS, CPI_GROUPS, TRADE, TRADE_PARTNERS, PROVINCES, HEALTH, EDUCATION, ENVIRONMENT, WORK, RELEASES, fmtNum } from "./data.js";
import { lineChart, barChart, hbarChart, donutChart } from "./charts.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function srcNote(text) {
  return '<p class="src">Sumber: ' + esc(text) + "</p>";
}

function kpiCard(label, value, sub, source) {
  return '<article class="kpi"><p class="kpi-label">' + esc(label) + '</p><p class="kpi-value">' + esc(value) + '</p><p class="kpi-sub">' + esc(sub) + '</p><p class="kpi-src">' + esc(source) + "</p></article>";
}

function sectionHead(title, intro) {
  return '<div class="sec-head"><h2>' + esc(title) + "</h2><p>" + esc(intro) + "</p></div>";
}

function statRows(list) {
  return '<dl class="stat-list">' + list.map((r) =>
    '<div class="stat-row"><dt>' + esc(r.label) + '</dt><dd><b>' + esc(r.value) + '</b><span>' + esc(r.source) + "</span></dd></div>"
  ).join("") + "</dl>";
}

function annualTable() {
  const rows = YEARS.map((y) => {
    const a = ANNUAL[y];
    return "<tr><td><b>" + y + "</b></td><td>" + fmtNum(a.pop, 1) + "</td><td>" + fmtNum(a.gdpRp, 1) + "</td><td>" + fmtNum(a.gdpUsd, 1) + "</td><td>" + fmtNum(a.gdpPcUsd, 0) + "</td><td>" + fmtNum(a.growth, 2) + "</td><td>" + fmtNum(a.infl, 1) + "</td><td>" + fmtNum(a.unemp, 2) + "</td><td>" + fmtNum(a.poverty, 2) + "</td></tr>";
  }).join("");
  return '<div class="table-wrap"><table class="data-table"><thead><tr><th>Tahun</th><th>Penduduk (jt)</th><th>PDB (Rp triliun)</th><th>PDB (US$ miliar)</th><th>PDB/kapita (US$)</th><th>Pertumbuhan (%)</th><th>Inflasi (%)</th><th>Pengangguran (%)</th><th>Kemiskinan (%)</th></tr></thead><tbody>' + rows + "</tbody></table></div>";
}

// ---- Beranda / dashboard -------------------------------------------------
export function viewHome(state) {
  const y = state.year;
  const a = ANNUAL[y];
  const prev = ANNUAL[y - 1];
  const growthNote = prev ? "dari " + fmtNum(prev.growth, 2) + "% pada " + (y - 1) : "tahun dasar 2020";
  const topProv = PROVINCES.slice().sort((x, z) => z.pop - x.pop).slice(0, 6)
    .map((p) => ({ name: p.name, value: p.pop }));
  const growthSeries = YEARS.map((yy) => ANNUAL[yy].growth);
  return '' +
  '<section class="hero"><div class="hero-text"><p class="eyebrow">Portal Statistik Nusantara · Indonesia</p>' +
  '<h1>Angka Indonesia,<br>terbuka untuk semua.</h1>' +
  '<p class="lede">Penduduk 283,5 juta jiwa, ekonomi US$ 1,40 triliun, dan 38 provinsi — ' +
  'semua angka di sini dikutip dari publikasi resmi BPS, Bank Dunia, IMF dan kementerian, ' +
  'lengkap dengan tahun dan sumbernya. Pilih tahun di atas untuk melihat angka tahun itu.</p>' +
  '<div class="hero-facts"><span><b>38</b> provinsi</span><span><b>17.508</b> pulau</span><span><b>1,92 jt km²</b> daratan</span><span><b>4</b> terbesar penduduk dunia</span></div></div>' +
  '<div class="hero-card"><h2>Rilis terbaru</h2><ul class="releases">' +
  RELEASES.map((r) => '<li><span class="rel-date">' + esc(r.date) + "</span><b>" + esc(r.title) + "</b><span class=\"rel-src\">" + esc(r.source) + "</span></li>").join("") +
  "</ul></div></section>" +
  '<section>' + sectionHead("Sekilas " + y, "Enam angka utama Indonesia tahun " + y + ". Ubah tahun di bilah atas untuk melihat tahun lain.") +
  '<div class="kpi-grid">' +
  kpiCard("Penduduk", fmtNum(a.pop, 1) + " jt", "Negara ke-4 terpadat di dunia", ANNUAL_SOURCE.pop) +
  kpiCard("PDB nominal", "Rp " + fmtNum(a.gdpRp, 0) + " triliun", "US$ " + fmtNum(a.gdpUsd, 1) + " miliar", ANNUAL_SOURCE.gdpRp) +
  kpiCard("PDB per kapita", "US$ " + fmtNum(a.gdpPcUsd, 0), "Rp 78,62 jt per orang", ANNUAL_SOURCE.gdpPcUsd) +
  kpiCard("Pertumbuhan ekonomi", fmtNum(a.growth, 2) + "%", growthNote, ANNUAL_SOURCE.growth) +
  kpiCard("Inflasi (rata-rata)", fmtNum(a.infl, 1) + "%", "IHK tahunan, rata-rata", ANNUAL_SOURCE.infl) +
  kpiCard("Kemiskinan", fmtNum(a.poverty, 2) + "%", "24,06 jt penduduk miskin", ANNUAL_SOURCE.poverty) +
  "</div></section>" +
  '<section class="two-col"><div class="card"><h3>Pertumbuhan ekonomi, 2020–2024</h3>' +
  lineChart(YEARS.map(String), growthSeries, { unit: "%", decimals: 2, min: -3, max: 6 }) +
  srcNote("BPS, 2024. Tahun 2020 terkontraksi −2,07% karena pandemi; 2022–2024 stabil di atas 5%.") +
  '<p class="card-link"><a href="#/ekonomi">Lihat halaman Ekonomi →</a></p></div>' +
  '<div class="card"><h3>PDB menurut sektor, 2024</h3>' +
  donutChart(SECTORS.slice(0, 8).map((s) => ({ name: s.name, value: s.share })), { center: "18,7%", colors: null }) +
  srcNote("BPS, 2024. Industri pengolahan tetap penopang terbesar PDB.") +
  '<p class="card-link"><a href="#/ekonomi">Lihat halaman Ekonomi →</a></p></div></section>' +
  '<section class="two-col"><div class="card"><h3>Provinsi terpadat, 2024</h3>' +
  hbarChart(topProv, { unit: " jt", decimals: 1 }) +
  srcNote("BPS, 2024 (estimasi tengah tahun). Jawa Barat sendiri dihuni 49,9 juta orang.") +
  '<p class="card-link"><a href="#/daerah">Lihat semua 38 provinsi →</a></p></div>' +
  '<div class="card"><h3>Pengangguran terus turun</h3><p class="big-stat">' + fmtNum(a.unemp, 2) + '%</p>' +
  '<p>Pengangguran terbuka Agustus ' + y + ', dari 7,07% pada Agustus 2020. Angkatan kerja mencapai 149,4 juta orang; ' +
  'tingkat partisipasi angkatan kerja 70,6%.</p>' +
  srcNote("BPS Sakernas, Agustus 2024.") +
  '<p class="card-link"><a href="#/kerja">Lihat halaman Ketenagakerjaan →</a></p></div></section>';
}

// ---- Penduduk & demografi -------------------------------------------------
export function viewPenduduk() {
  const popSeries = YEARS.map((y) => ANNUAL[y].pop);
  return '' +
  sectionHead("Penduduk & Demografi", "283,5 juta jiwa pada 2024 — negara keempat terpadat di dunia, dengan 58,8% penduduk tinggal di perkotaan.") +
  '<section class="two-col"><div class="card"><h3>Pertumbuhan penduduk, 2020–2024</h3>' +
  lineChart(YEARS.map(String), popSeries, { unit: " jt", decimals: 1, min: 270, max: 286 }) +
  srcNote("World Bank WDI, 2024. Laju tumbuh sekitar 0,8% per tahun.") + "</div>" +
  '<div class="card"><h3>Struktur umur, 2024</h3>' +
  donutChart(AGE_GROUPS.map((g) => ({ name: g.name, value: g.share })), { center: "24,6%" }) +
  srcNote("World Bank WDI / BPS, 2024. Satu dari empat penduduk berusia di bawah 15 tahun.") + "</div></section>" +
  '<section class="card"><h3>Komposisi umur penduduk</h3>' +
  hbarChart(AGE_GROUPS.map((g) => ({ name: g.name, value: g.share })), { unit: "%", decimals: 1, max: 50 }) +
  srcNote("World Bank WDI / BPS, 2024. Kelompok 25–54 tahun adalah yang terbesar: 42,1% dari penduduk.") +
  '<p class="card-link"><a href="#/daerah">Bandingkan antarprovinsi →</a></p></section>';
}

// ---- Ekonomi ----------------------------------------------------------------
export function viewEkonomi(state) {
  const gdpSeries = YEARS.map((y) => ANNUAL[y].gdpRp);
  const growthSeries = YEARS.map((y) => ANNUAL[y].growth);
  const donutRows = state.sectorMode === "jobs" ? JOBS_BY_SECTOR : SECTORS.slice(0, 8);
  const donutTitle = state.sectorMode === "jobs" ? "Pekerja menurut sektor, 2024" : "PDB menurut sektor, 2024";
  return '' +
  sectionHead("Ekonomi", "PDB Rp 22.139 triliun pada 2024 (US$ 1.396 miliar), tumbuh 5,03% — ekonomi terbesar di Asia Tenggara.") +
  '<div class="toggle-row" role="group" aria-label="Pilih tampilan sektor"><span>Tampilan sektor:</span>' +
  '<button data-sector-mode="gdp" class="' + (state.sectorMode !== "jobs" ? "on" : "") + '">PDB (%)</button>' +
  '<button data-sector-mode="jobs" class="' + (state.sectorMode === "jobs" ? "on" : "") + '">Pekerja (%)</button></div>' +
  '<section class="two-col"><div class="card"><h3>PDB nominal, 2020–2024 (Rp triliun)</h3>' +
  lineChart(YEARS.map(String), gdpSeries, { unit: "", decimals: 0, min: 14000, max: 23000 }) +
  srcNote("BPS, 2024. PDB naik Rp 6.695 triliun dalam empat tahun.") + "</div>" +
  '<div class="card"><h3>' + esc(donutTitle) + "</h3>" +
  donutChart(donutRows.map((s) => ({ name: s.name, value: s.share })), { center: state.sectorMode === "jobs" ? "28,0%" : "18,7%" }) +
  srcNote(state.sectorMode === "jobs" ? "BPS Sakernas, Agustus 2024. Pertanian masih menyerap pekerja terbanyak." : "BPS, 2024. Industri pengolahan 18,7% dari PDB.") + "</div></section>" +
  '<section class="card"><h3>Pertumbuhan ekonomi tahunan, 2020–2024 (%)</h3>' +
  barChart(YEARS.map(String), growthSeries, { unit: "%", decimals: 2 }) +
  srcNote("BPS, 2024. Kontraksi 2020 (−2,07%) diikuti pemulihan 3,70% pada 2021 dan tiga tahun berturut-turut di atas 5%.") + "</div></section>" +
  '<section><h3>Angka tahunan</h3>' + annualTable() + srcNote("BPS; World Bank WDI; IMF World Economic Outlook. Lihat halaman Data untuk mengunduh tabel ini sebagai CSV.") + "</section>";
}

// ---- Ketenagakerjaan --------------------------------------------------------
export function viewKerja() {
  const unempSeries = YEARS.map((y) => ANNUAL[y].unemp);
  return '' +
  sectionHead("Ketenagakerjaan", "149,4 juta orang bekerja atau mencari kerja pada Agustus 2024; 59,2% di antaranya pekerja informal.") +
  '<section class="two-col"><div class="card"><h3>Pengangguran terbuka, 2020–2024 (%)</h3>' +
  lineChart(YEARS.map(String), unempSeries, { unit: "%", decimals: 2, min: 4, max: 8 }) +
  srcNote("BPS Sakernas, Agustus tiap tahun. Turun dari 7,07% (2020) ke 4,91% (2024).") + "</div>" +
  '<div class="card"><h3>Pekerja menurut sektor, 2024</h3>' +
  hbarChart(JOBS_BY_SECTOR.map((s) => ({ name: s.name, value: s.share })), { unit: "%", decimals: 1, max: 35 }) +
  srcNote("BPS Sakernas, Agustus 2024.") + "</div></section>" +
  '<section><h3>Indikator pasar kerja</h3>' + statRows(WORK) + "</section>";
}

// ---- Harga & inflasi ---------------------------------------------------------
export function viewHarga() {
  const inflSeries = YEARS.map((y) => ANNUAL[y].infl);
  return '' +
  sectionHead("Harga & Inflasi", "Inflasi rata-rata 2024 sebesar 2,3% — di dalam sasaran Bank Indonesia 2,5% ± 1%.") +
  '<section class="two-col"><div class="card"><h3>Inflasi IHK rata-rata, 2020–2024 (%)</h3>' +
  barChart(YEARS.map(String), inflSeries, { unit: "%", decimals: 1 }) +
  srcNote("World Bank WDI, 2024. Puncak 4,2% pada 2022 saat harga energi dunia melonjak.") + "</div>" +
  '<div class="card"><h3>Inflasi per kelompok, Desember 2024 (yoy, %)</h3>' +
  hbarChart(CPI_GROUPS.map((g) => ({ name: g.name, value: g.value })), { unit: "%", decimals: 1, max: 5 }) +
  srcNote("BPS, Desember 2024. Kelompok makanan mencatat inflasi tertinggi, 3,9%.") + "</div></section>" +
  '<section class="card"><h3>Apa artinya?</h3><p>Inflasi Desember 2024 (yoy) hanya 1,57% — terendah dalam beberapa tahun — ' +
  "sementara inflasi rata-rata setahun 2,3%. Bank Indonesia menjaga sasaran inflasi 2,5% ± 1% sejak 2024.</p>" +
  srcNote("BPS; Bank Indonesia, 2024.") + "</section>";
}

// ---- Kesehatan ---------------------------------------------------------------
export function viewKesehatan() {
  return '' +
  sectionHead("Kesehatan", "Harapan hidup 71,3 tahun (2024); stunting balita 21,5% (2023) — dua angka yang paling sering dicari dari sektor kesehatan.") +
  '<section><h3>Indikator kesehatan</h3>' + statRows(HEALTH) + "</section>" +
  '<section class="card"><h3>Catatan</h3><p>Stunting turun dari 24,4% pada 2021 menjadi 21,5% pada 2023 menurut ' +
  "Survei Status Gizi Indonesia, namun masih di atas target pemerintah 14% pada 2024. " +
  "Kematian bayi 18,8 per 1.000 kelahiran hidup (World Bank, 2023) menempatkan Indonesia di tengah negara Asia Tenggara.</p>" +
  srcNote("SSGI 2023; World Bank WDI; WHO, 2023.") + "</section>";
}

// ---- Pendidikan --------------------------------------------------------------
export function viewPendidikan() {
  return '' +
  sectionHead("Pendidikan", "Indeks Pembangunan Manusia 75,02 pada 2024; rata-rata lama sekolah 9,0 tahun; melek huruf 98,9%.") +
  '<section><h3>Indikator pendidikan</h3>' + statRows(EDUCATION) + "</section>" +
  '<section class="card"><h3>Catatan</h3><p>Harapan lama sekolah 13,2 tahun berarti anak yang mulai sekolah pada 2024 ' +
  "diharapkan bersekolah hingga jenjang diploma. Partisipasi sekolah usia 7–12 tahun hampir universal (99,4%), " +
  "sementara pada usia 16–18 tahun turun ke 75,8% — titik di mana banyak remaja keluar dari sekolah.</p>" +
  srcNote("BPS; BPS Susenas, 2024.") + "</section>";
}

// ---- Lingkungan & energi ------------------------------------------------------
export function viewLingkungan() {
  return '' +
  sectionHead("Lingkungan & Energi", "Hutan 95,6 juta hektare; energi terbarukan 19,5% dari bauran primer; rasio elektrifikasi 99,8%.") +
  '<section><h3>Indikator lingkungan dan energi</h3>' + statRows(ENVIRONMENT) + "</section>" +
  '<section class="card"><h3>Catatan</h3><p>Indonesia adalah negara kepulauan terbesar di dunia: 17.508 pulau ' +
  "dengan luas daratan 1,92 juta km². Hutan tropisnya termasuk yang terluas di dunia, dan pemerintah menargetkan " +
  "bauran energi terbarukan 23% pada 2025.</p>" +
  srcNote("KLHK, 2023; Kementerian ESDM, 2024; World Bank WDI, 2024.") + "</section>";
}

// ---- Perdagangan ---------------------------------------------------------------
export function viewPerdagangan() {
  return '' +
  sectionHead("Perdagangan", "Ekspor 2024 US$ 264,7 miliar, impor US$ 233,7 miliar — surplus US$ 31,0 miliar, tahun kelima berturut-turut.") +
  '<section class="two-col"><div class="card"><h3>Ekspor vs impor, 2020–2024 (US$ miliar)</h3>' +
  '<div class="dual-legend"><span><i class="sw-teal"></i>Ekspor</span><span><i class="sw-amber"></i>Impor</span></div>' +
  barChart(TRADE.years.map(String), TRADE.exports, { unit: "", decimals: 0 }) +
  srcNote("BPS, 2024. Ekspor 2022 melonjak ke US$ 291,9 miliar saat harga komoditas memuncak.") + "</div>" +
  '<div class="card"><h3>Tujuan ekspor utama, 2024 (US$ miliar)</h3>' +
  hbarChart(TRADE_PARTNERS.map((p) => ({ name: p.name, value: p.value })), { unit: "", decimals: 1, max: 130 }) +
  srcNote("BPS, 2024. Tiongkok menyerap US$ 62,4 miliar — hampir seperempat ekspor Indonesia.") + "</div></section>" +
  '<section class="card"><h3>Neraca perdagangan</h3><p>Surplus 2024 sebesar US$ 31,0 miliar ' +
  "(ekspor US$ 264,7 miliar dikurangi impor US$ 233,7 miliar). Surplus ditopang ekspor batu bara, minyak sawit, " +
  "dan besi-baja, sementara impor terbesar adalah mesin, bahan bakar, dan bahan baku industri.</p>" +
  srcNote("BPS, 2024.") + "</section>";
}

// ---- Daerah / provinsi ----------------------------------------------------------
export function provinceRows(state) {
  let list = PROVINCES.slice();
  const q = state.query.trim().toLowerCase();
  if (q) list = list.filter((p) => p.name.toLowerCase().includes(q));
  const key = state.sortKey;
  const dir = state.sortDir;
  if (key === "name") list.sort((a, b) => a.name.localeCompare(b.name, "id") * dir);
  else list.sort((a, b) => (a[key] - b[key]) * dir);
  return list;
}

export function viewDaerah(state) {
  const rows = provinceRows(state);
  const metric = state.provMetric;
  const top = PROVINCES.slice().sort((a, b) => b[metric] - a[metric]).slice(0, 10)
    .map((p) => ({ name: p.name, value: p[metric] }));
  const metricLabel = metric === "pop" ? "Penduduk (jt jiwa)" : metric === "poverty" ? "Kemiskinan (%)" : "PDRB per kapita (Rp jt)";
  const metricUnit = metric === "pop" ? " jt" : metric === "poverty" ? "%" : "";
  const body = rows.map((p) =>
    "<tr><td><b>" + esc(p.name) + "</b></td><td>" + fmtNum(p.pop, 1) + "</td><td>" + fmtNum(p.poverty, 1) + "</td><td>" + fmtNum(p.gdpPc, 1) + "</td><td>" + fmtNum(p.unemp, 1) + "</td></tr>"
  ).join("");
  const sortBtn = (key, label) => '<button class="sort-btn" data-sort="' + key + '">' + label + (state.sortKey === key ? (state.sortDir === 1 ? " ▲" : " ▼") : "") + "</button>";
  return '' +
  sectionHead("Daerah / Provinsi", "Semua 38 provinsi: penduduk, kemiskinan, PDRB per kapita, dan pengangguran. Klik judul kolom untuk mengurutkan; ketik untuk mencari.") +
  '<div class="controls-row"><label class="search-box">Cari provinsi <input id="prov-search" type="search" placeholder="mis. Jawa, Papua, Bali…" value="' + esc(state.query) + '"></label>' +
  '<div class="toggle-row"><span>Bagan teratas:</span>' +
  '<button data-prov-metric="pop" class="' + (metric === "pop" ? "on" : "") + '">Penduduk</button>' +
  '<button data-prov-metric="poverty" class="' + (metric === "poverty" ? "on" : "") + '">Kemiskinan</button>' +
  '<button data-prov-metric="gdpPc" class="' + (metric === "gdpPc" ? "on" : "") + '">PDRB/kapita</button></div></div>' +
  '<section class="two-col"><div class="card"><h3>10 provinsi teratas — ' + esc(metricLabel) + "</h3>" +
  hbarChart(top, { unit: metricUnit, decimals: 1, max: null }) +
  srcNote("BPS, 2024.") + "</div>" +
  '<div class="card"><h3>' + rows.length + " provinsi" + (state.query ? ' cocok dengan "' + esc(state.query) + '"' : "") + "</h3>" +
  '<p>Provinsi termiskin adalah Papua Pegunungan (32,5%), sementara PDRB per kapita tertinggi ada di DKI Jakarta ' +
  "(Rp 322,4 jt). Jawa Barat adalah provinsi terpadat dengan 49,9 juta jiwa — lebih dari seperenam penduduk Indonesia.</p>" +
  srcNote("BPS, 2024.") + "</div></section>" +
  '<section><div class="table-wrap"><table class="data-table"><thead><tr><th>' + sortBtn("name", "Provinsi") + "</th><th>" + sortBtn("pop", "Penduduk (jt)") + "</th><th>" + sortBtn("poverty", "Kemiskinan (%)") + "</th><th>" + sortBtn("gdpPc", "PDRB/kapita (Rp jt)") + "</th><th>" + sortBtn("unemp", "Pengangguran (%)") + "</th></tr></thead><tbody>" + body + "</tbody></table></div>" +
  srcNote("BPS, 2024: penduduk estimasi tengah tahun; kemiskinan September 2024; pengangguran Agustus 2024; PDRB per kapita 2024.") + "</section>";
}

// ---- Data & publikasi ------------------------------------------------------------
export function viewData(state) {
  const rows = provinceRows(state);
  const body = rows.map((p) =>
    "<tr><td><b>" + esc(p.name) + "</b></td><td>" + fmtNum(p.pop, 1) + "</td><td>" + fmtNum(p.poverty, 1) + "</td><td>" + fmtNum(p.gdpPc, 1) + "</td><td>" + fmtNum(p.unemp, 1) + "</td></tr>"
  ).join("");
  return '' +
  sectionHead("Data & Publikasi", "Semua angka di situs ini dalam dua tabel yang bisa diunduh. Tombol unduh membuat file CSV langsung dari data di halaman ini — tanpa jaringan.") +
  '<div class="controls-row"><button id="dl-annual" class="btn">Unduh indikator tahunan (CSV)</button>' +
  '<button id="dl-prov" class="btn">Unduh data provinsi (CSV)</button>' +
  '<label class="search-box">Cari provinsi <input id="prov-search" type="search" placeholder="mis. Jawa, Papua…" value="' + esc(state.query) + '"></label></div>' +
  '<section><h3>Indikator tahunan Indonesia, 2020–2024</h3>' + annualTable() +
  srcNote("Sumber per kolom: penduduk — World Bank WDI; PDB Rp — BPS; PDB US$ — World Bank; PDB/kapita — IMF; pertumbuhan — BPS; inflasi — World Bank; pengangguran — BPS Sakernas Agustus; kemiskinan — BPS September.") + "</section>" +
  '<section><h3>Data provinsi, 2024 (' + rows.length + " baris)</h3>" +
  '<div class="table-wrap"><table class="data-table"><thead><tr><th>Provinsi</th><th>Penduduk (jt)</th><th>Kemiskinan (%)</th><th>PDRB/kapita (Rp jt)</th><th>Pengangguran (%)</th></tr></thead><tbody>' + body + "</tbody></table></div>" +
  srcNote("BPS, 2024.") + "</section>";
}

// ---- Metodologi & sumber ------------------------------------------------------------
export function viewMetodologi() {
  const groups = [
    { title: "Penduduk", items: ["Jumlah penduduk dan struktur umur — World Bank, World Development Indicators, 2024.", "Penduduk provinsi — BPS, estimasi tengah tahun 2024."] },
    { title: "Ekonomi", items: ["PDB nominal (Rp) dan pertumbuhan — BPS, Berita Resmi Statistik, 2024.", "PDB (US$) dan PDB per kapita — World Bank WDI dan IMF World Economic Outlook, 2024.", "PDB menurut sektor — BPS, 2024."] },
    { title: "Ketenagakerjaan", items: ["Pengangguran, angkatan kerja, pekerja informal — BPS, Survei Angkatan Kerja Nasional (Sakernas), Agustus 2024.", "Upah minimum — Kementerian Ketenagakerjaan, 2024."] },
    { title: "Harga", items: ["Inflasi rata-rata — World Bank WDI, 2024.", "Inflasi per kelompok — BPS, Desember 2024."] },
    { title: "Kesehatan & pendidikan", items: ["Harapan hidup, kematian bayi — World Bank WDI, 2023–2024.", "Stunting — Survei Status Gizi Indonesia (SSGI), 2023.", "Kematian ibu — WHO, 2023.", "IPM, lama sekolah, melek huruf — BPS, 2024."] },
    { title: "Lingkungan, energi & perdagangan", items: ["Kawasan hutan — Kementerian Lingkungan Hidup dan Kehutanan, 2023.", "Energi terbarukan dan elektrifikasi — Kementerian ESDM, 2024.", "Ekspor, impor, mitra dagang — BPS, 2024."] },
  ];
  return '' +
  sectionHead("Metodologi & Sumber", "Setiap angka di NusaStat berasal dari publikasi resmi. Halaman ini mencatat sumber dan tahun tiap kelompok indikator, serta cara angka ditampilkan.") +
  '<section class="card"><h3>Prinsip penyajian</h3><ul class="method-list">' +
  "<li>Angka dibulatkan untuk dibaca, bukan untuk dikutip ulang tanpa memeriksa publikasi aslinya.</li>" +
  "<li>Tahun yang tercantum adalah tahun data, bukan tahun publikasi.</li>" +
  "<li>Nilai provinsi adalah estimasi tengah tahun 2024 dari BPS; kemiskinan per September 2024, pengangguran per Agustus 2024.</li>" +
  "<li>Situs ini tidak mengambil data dari jaringan: semua angka tersimpan di berkas data situs dan dapat diperiksa.</li>" +
  "</ul></section>" +
  groups.map((g) => '<section class="card"><h3>' + esc(g.title) + "</h3><ul class=\"method-list\">" + g.items.map((i) => "<li>" + esc(i) + "</li>").join("") + "</ul></section>").join("");
}

export const ROUTES = {
  "": viewHome,
  "penduduk": viewPenduduk,
  "ekonomi": viewEkonomi,
  "kerja": viewKerja,
  "harga": viewHarga,
  "kesehatan": viewKesehatan,
  "pendidikan": viewPendidikan,
  "lingkungan": viewLingkungan,
  "perdagangan": viewPerdagangan,
  "daerah": viewDaerah,
  "data": viewData,
  "metodologi": viewMetodologi,
};
