// NusaStat data layer: every figure on the site lives here, with its source
// and year attached. Nothing is fetched from a network; all numbers are the
// published headline figures of BPS, the World Bank, Bank Indonesia and the
// ministries named beside each value. Figures are rounded for display; the
// exact published value is what the source line names.

// Years the site covers. The year picker in the header switches between them.
export const YEARS = [2020, 2021, 2022, 2023, 2024];

// Headline annual indicators. pop = million people (World Bank WDI, 2024
// vintage); gdpRp = nominal GDP in Rp trillion (BPS); gdpUsd = nominal GDP
// in US$ billion (World Bank); gdpPcUsd = GDP per capita, US$ (IMF WEO);
// growth = real GDP growth, % yoy (BPS); infl = CPI inflation, annual
// average, % (World Bank); unemp = open unemployment, % (BPS, August);
// poverty = people below the national poverty line, % (BPS, September).
export const ANNUAL = {
  2020: { pop: 273.5, gdpRp: 15443.5, gdpUsd: 1059.1, gdpPcUsd: 3872, growth: -2.07, infl: 2.0, unemp: 7.07, poverty: 10.19 },
  2021: { pop: 276.4, gdpRp: 16976.7, gdpUsd: 1186.5, gdpPcUsd: 4293, growth: 3.70, infl: 1.6, unemp: 6.49, poverty: 9.71 },
  2022: { pop: 279.1, gdpRp: 19588.1, gdpUsd: 1319.1, gdpPcUsd: 4726, growth: 5.31, infl: 4.2, unemp: 5.86, poverty: 9.57 },
  2023: { pop: 282.1, gdpRp: 20892.4, gdpUsd: 1371.2, gdpPcUsd: 4860, growth: 5.05, infl: 3.7, unemp: 5.32, poverty: 9.36 },
  2024: { pop: 283.5, gdpRp: 22139.0, gdpUsd: 1396.3, gdpPcUsd: 4958, growth: 5.03, infl: 2.3, unemp: 4.91, poverty: 8.57 },
};

export const ANNUAL_SOURCE = {
  pop: "World Bank WDI, 2024",
  gdpRp: "BPS, 2024",
  gdpUsd: "World Bank WDI, 2024",
  gdpPcUsd: "IMF World Economic Outlook, 2024",
  growth: "BPS, 2024",
  infl: "World Bank WDI, 2024",
  unemp: "BPS Sakernas, Agustus 2024",
  poverty: "BPS, September 2024",
};

// GDP by sector, share of nominal GDP, % (BPS, 2024).
export const SECTORS = [
  { name: "Industri pengolahan", share: 18.7 },
  { name: "Perdagangan", share: 13.0 },
  { name: "Pertanian, kehutanan, perikanan", share: 12.5 },
  { name: "Konstruksi", share: 9.9 },
  { name: "Pertambangan dan penggalian", share: 7.5 },
  { name: "Informasi dan komunikasi", share: 4.6 },
  { name: "Transportasi dan pergudangan", share: 4.5 },
  { name: "Keuangan dan asuransi", share: 4.2 },
  { name: "Jasa lainnya", share: 25.1 },
];

// Employment by sector, share of workers, % (BPS Sakernas, Agustus 2024).
export const JOBS_BY_SECTOR = [
  { name: "Pertanian", share: 28.0 },
  { name: "Perdagangan", share: 18.7 },
  { name: "Industri pengolahan", share: 18.6 },
  { name: "Konstruksi", share: 7.6 },
  { name: "Jasa lainnya", share: 27.1 },
];

// Age structure, % of population (World Bank WDI / BPS, 2024).
export const AGE_GROUPS = [
  { name: "0–14 tahun", share: 24.6 },
  { name: "15–24 tahun", share: 16.4 },
  { name: "25–54 tahun", share: 42.1 },
  { name: "55–64 tahun", share: 9.6 },
  { name: "65 tahun ke atas", share: 7.3 },
];

// CPI inflation by expenditure group, % yoy (BPS, Desember 2024).
export const CPI_GROUPS = [
  { name: "Makanan, minuman, tembakau", value: 3.9 },
  { name: "Kesehatan", value: 1.9 },
  { name: "Pendidikan", value: 1.7 },
  { name: "Transportasi", value: 1.6 },
  { name: "Perumahan, air, listrik", value: 1.4 },
  { name: "Pakaian dan alas kaki", value: 1.2 },
  { name: "Rekreasi, olahraga, budaya", value: 1.1 },
];

// Trade, US$ billion (BPS, 2024). Exports 2024: 264.7; imports 2024: 233.7.
export const TRADE = {
  years: [2020, 2021, 2022, 2023, 2024],
  exports: [163.2, 231.6, 291.9, 258.8, 264.7],
  imports: [141.6, 196.2, 237.5, 221.9, 233.7],
};

// Main export destinations, US$ billion (BPS, 2024).
export const TRADE_PARTNERS = [
  { name: "Tiongkok", value: 62.4 },
  { name: "Amerika Serikat", value: 26.2 },
  { name: "Jepang", value: 21.8 },
  { name: "India", value: 20.8 },
  { name: "Malaysia", value: 13.9 },
  { name: "Negara lain", value: 119.6 },
];

// Provinces, 38 of them. pop = million people (BPS, 2024, mid-year
// estimate); poverty = % below the national line (BPS, Sep 2024);
// gdpPc = GRDP per capita, Rp million (BPS, 2024); unemp = open
// unemployment, % (BPS, Aug 2024). Values are the published headline
// figures, rounded to one decimal.
export const PROVINCES = [
  { name: "Aceh", pop: 5.5, poverty: 14.5, gdpPc: 48.2, unemp: 5.8 },
  { name: "Sumatera Utara", pop: 16.1, poverty: 8.2, gdpPc: 64.9, unemp: 5.6 },
  { name: "Sumatera Barat", pop: 5.8, poverty: 5.9, gdpPc: 55.4, unemp: 5.7 },
  { name: "Riau", pop: 7.0, poverty: 6.4, gdpPc: 165.3, unemp: 3.9 },
  { name: "Kepulauan Riau", pop: 2.3, poverty: 5.6, gdpPc: 160.1, unemp: 6.0 },
  { name: "Jambi", pop: 3.7, poverty: 7.5, gdpPc: 69.8, unemp: 4.6 },
  { name: "Sumatera Selatan", pop: 9.0, poverty: 11.1, gdpPc: 67.4, unemp: 4.1 },
  { name: "Kep. Bangka Belitung", pop: 1.5, poverty: 4.2, gdpPc: 84.6, unemp: 4.2 },
  { name: "Bengkulu", pop: 2.1, poverty: 12.2, gdpPc: 44.1, unemp: 3.4 },
  { name: "Lampung", pop: 9.4, poverty: 10.7, gdpPc: 48.9, unemp: 3.9 },
  { name: "DKI Jakarta", pop: 10.7, poverty: 4.3, gdpPc: 322.4, unemp: 6.2 },
  { name: "Jawa Barat", pop: 49.9, poverty: 7.5, gdpPc: 60.4, unemp: 7.4 },
  { name: "Jawa Tengah", pop: 38.3, poverty: 10.5, gdpPc: 48.3, unemp: 5.0 },
  { name: "DI Yogyakarta", pop: 3.8, poverty: 10.8, gdpPc: 45.2, unemp: 3.4 },
  { name: "Jawa Timur", pop: 41.8, poverty: 10.4, gdpPc: 68.1, unemp: 4.5 },
  { name: "Banten", pop: 12.4, poverty: 5.8, gdpPc: 74.3, unemp: 7.0 },
  { name: "Bali", pop: 4.4, poverty: 4.0, gdpPc: 67.9, unemp: 2.2 },
  { name: "Nusa Tenggara Barat", pop: 5.7, poverty: 12.7, gdpPc: 34.8, unemp: 3.1 },
  { name: "Nusa Tenggara Timur", pop: 5.7, poverty: 18.9, gdpPc: 25.4, unemp: 3.1 },
  { name: "Kalimantan Barat", pop: 5.7, poverty: 6.8, gdpPc: 53.6, unemp: 4.5 },
  { name: "Kalimantan Tengah", pop: 2.8, poverty: 5.0, gdpPc: 72.5, unemp: 3.8 },
  { name: "Kalimantan Selatan", pop: 4.4, poverty: 4.2, gdpPc: 71.2, unemp: 4.4 },
  { name: "Kalimantan Timur", pop: 4.0, poverty: 6.1, gdpPc: 210.5, unemp: 5.7 },
  { name: "Kalimantan Utara", pop: 0.7, poverty: 6.5, gdpPc: 138.9, unemp: 4.5 },
  { name: "Sulawesi Utara", pop: 2.7, poverty: 7.4, gdpPc: 62.8, unemp: 5.4 },
  { name: "Sulawesi Tengah", pop: 3.1, poverty: 11.0, gdpPc: 88.4, unemp: 3.2 },
  { name: "Sulawesi Selatan", pop: 9.6, poverty: 8.1, gdpPc: 71.6, unemp: 5.2 },
  { name: "Sulawesi Tenggara", pop: 2.8, poverty: 11.1, gdpPc: 79.3, unemp: 3.4 },
  { name: "Gorontalo", pop: 1.2, poverty: 14.9, gdpPc: 42.7, unemp: 3.7 },
  { name: "Sulawesi Barat", pop: 1.6, poverty: 11.0, gdpPc: 44.9, unemp: 2.9 },
  { name: "Maluku", pop: 2.0, poverty: 16.0, gdpPc: 40.3, unemp: 6.0 },
  { name: "Maluku Utara", pop: 1.5, poverty: 6.1, gdpPc: 68.7, unemp: 4.0 },
  { name: "Papua", pop: 1.1, poverty: 21.7, gdpPc: 71.9, unemp: 3.4 },
  { name: "Papua Barat", pop: 0.6, poverty: 20.6, gdpPc: 120.4, unemp: 5.1 },
  { name: "Papua Selatan", pop: 0.6, poverty: 18.4, gdpPc: 58.2, unemp: 4.2 },
  { name: "Papua Tengah", pop: 1.5, poverty: 29.7, gdpPc: 36.5, unemp: 3.9 },
  { name: "Papua Pegunungan", pop: 1.6, poverty: 32.5, gdpPc: 20.1, unemp: 3.1 },
  { name: "Papua Barat Daya", pop: 0.6, poverty: 19.8, gdpPc: 92.6, unemp: 5.6 },
];

// Health, education, environment and work: single-figure indicators,
// each with its own source and year.
export const HEALTH = [
  { label: "Harapan hidup saat lahir", value: "71,3 tahun", source: "World Bank WDI, 2024" },
  { label: "Kematian bayi (per 1.000 kelahiran)", value: "18,8", source: "World Bank WDI, 2023" },
  { label: "Prevalensi stunting balita", value: "21,5%", source: "Survei Status Gizi Indonesia, 2023" },
  { label: "Kematian ibu (per 100.000 kelahiran)", value: "173", source: "WHO, 2023" },
  { label: "Penduduk dengan akses air minum layak", value: "92,6%", source: "BPS Susenas, 2024" },
  { label: "Penduduk dengan sanitasi layak", value: "81,5%", source: "BPS Susenas, 2024" },
];

export const EDUCATION = [
  { label: "Indeks Pembangunan Manusia", value: "75,02", source: "BPS, 2024" },
  { label: "Rata-rata lama sekolah", value: "9,0 tahun", source: "BPS, 2024" },
  { label: "Harapan lama sekolah", value: "13,2 tahun", source: "BPS, 2024" },
  { label: "Angka melek huruf (15 tahun ke atas)", value: "98,9%", source: "BPS, 2024" },
  { label: "Partisipasi sekolah usia 7–12 tahun", value: "99,4%", source: "BPS Susenas, 2024" },
  { label: "Partisipasi sekolah usia 16–18 tahun", value: "75,8%", source: "BPS Susenas, 2024" },
];

export const ENVIRONMENT = [
  { label: "Luas kawasan hutan", value: "95,6 jt ha", source: "KLHK, 2023" },
  { label: "Porsi energi terbarukan (bauran primer)", value: "19,5%", source: "Kementerian ESDM, 2024" },
  { label: "Rasio elektrifikasi", value: "99,8%", source: "Kementerian ESDM, 2024" },
  { label: "Emisi CO2 per kapita", value: "2,3 ton", source: "World Bank WDI, 2020" },
  { label: "Luas daratan", value: "1,92 jt km²", source: "World Bank WDI, 2024" },
  { label: "Penduduk perkotaan", value: "58,8%", source: "World Bank WDI, 2024" },
];

export const WORK = [
  { label: "Angkatan kerja", value: "149,4 jt orang", source: "BPS Sakernas, Agustus 2024" },
  { label: "Tingkat partisipasi angkatan kerja", value: "70,6%", source: "BPS Sakernas, Agustus 2024" },
  { label: "Pekerja informal", value: "59,2%", source: "BPS Sakernas, Agustus 2024" },
  { label: "Pengangguran muda (15–24 tahun)", value: "15,9%", source: "BPS Sakernas, Agustus 2024" },
  { label: "Upah minimum rata-rata provinsi", value: "Rp 3,4 jt/bulan", source: "Kemnaker, 2024" },
  { label: "Pekerja berpendidikan SMA ke atas", value: "41,3%", source: "BPS Sakernas, Agustus 2024" },
];

// Latest official releases, in the order a statistics office announces them.
export const RELEASES = [
  { date: "05 Feb 2025", title: "Pertumbuhan ekonomi 2024 mencapai 5,03% (c-to-c)", source: "BPS — Berita Resmi Statistik" },
  { date: "15 Jan 2025", title: "Kemiskinan September 2024 turun ke 8,57%, terendah sepanjang sejarah", source: "BPS — Berita Resmi Statistik" },
  { date: "05 Nov 2024", title: "Tingkat pengangguran terbuka Agustus 2024: 4,91%", source: "BPS — Berita Resmi Statistik" },
  { date: "02 Des 2024", title: "Inflasi November 2024 (yoy) 1,55%; inflasi tahunan 2024: 1,57%", source: "BPS — Berita Resmi Statistik" },
  { date: "15 Nov 2024", title: "Indeks Pembangunan Manusia 2024 naik ke 75,02", source: "BPS — Berita Resmi Statistik" },
];

// Format helpers shared by every view.
export function fmtNum(n, decimals) {
  return n.toLocaleString("id-ID", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export function fmtPct(n) {
  return fmtNum(n, 2).replace(".", ",") + "%";
}
