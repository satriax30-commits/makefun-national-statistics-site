// NusaStat chart builders: every chart on the site is drawn here as plain
// inline SVG from the numbers in data.js. No library, no canvas, no network.
// Each builder returns an SVG string; views.js places it on the page.

const INK = "#1d2a28";
const MUTED = "#5c6b68";
const TEAL = "#0e5e54";
const TEAL_LIGHT = "#3d8a7d";
const AMBER = "#e9a13b";
const CORAL = "#c96a4a";
const GRID = "#e3ddd0";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// A line chart with labelled points. labels and values must be same length.
export function lineChart(labels, values, opts) {
  const o = Object.assign({ width: 640, height: 260, unit: "", color: TEAL, decimals: 1, min: null, max: null }, opts || {});
  const padL = 52, padR = 14, padT = 18, padB = 30;
  const w = o.width, h = o.height;
  const lo = o.min !== null ? o.min : Math.min.apply(null, values) * 0.92;
  const hi = o.max !== null ? o.max : Math.max.apply(null, values) * 1.06;
  const span = hi - lo || 1;
  const x = (i) => padL + (i * (w - padL - padR)) / (labels.length - 1);
  const y = (v) => padT + ((hi - v) / span) * (h - padT - padB);
  let g = "";
  for (let t = 0; t <= 4; t++) {
    const v = lo + (span * t) / 4;
    const yy = y(v);
    g += '<line x1="' + padL + '" y1="' + yy.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + yy.toFixed(1) + '" stroke="' + GRID + '" stroke-width="1"/>';
    g += '<text x="' + (padL - 6) + '" y="' + (yy + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="' + MUTED + '">' + v.toFixed(o.decimals) + o.unit + "</text>";
  }
  const pts = values.map((v, i) => x(i).toFixed(1) + "," + y(v).toFixed(1)).join(" ");
  g += '<polyline points="' + pts + '" fill="none" stroke="' + o.color + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>';
  values.forEach((v, i) => {
    g += '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(v).toFixed(1) + '" r="4" fill="#fff" stroke="' + o.color + '" stroke-width="2.5"/>';
    g += '<text x="' + x(i).toFixed(1) + '" y="' + (y(v) - 10).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + INK + '" style="paint-order:stroke;stroke:#fffdf8;stroke-width:3">' + v.toFixed(o.decimals) + o.unit + "</text>";
    g += '<text x="' + x(i).toFixed(1) + '" y="' + (h - 8) + '" text-anchor="middle" font-size="11" fill="' + MUTED + '">' + esc(labels[i]) + "</text>";
  });
  return '<svg viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="Grafik garis">' + g + "</svg>";
}

// A vertical bar chart. values may be negative (growth 2020 is).
export function barChart(labels, values, opts) {
  const o = Object.assign({ width: 640, height: 280, unit: "", color: TEAL, decimals: 1 }, opts || {});
  const padL = 52, padR = 10, padT = 24, padB = 30;
  const w = o.width, h = o.height;
  const lo = Math.min(0, Math.min.apply(null, values) * 1.15);
  const hi = Math.max.apply(null, values) * 1.12;
  const span = hi - lo || 1;
  const slot = (w - padL - padR) / labels.length;
  const bw = Math.min(64, slot * 0.62);
  const y = (v) => padT + ((hi - v) / span) * (h - padT - padB);
  let g = "";
  for (let t = 0; t <= 4; t++) {
    const v = lo + (span * t) / 4;
    const yy = y(v);
    g += '<line x1="' + padL + '" y1="' + yy.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + yy.toFixed(1) + '" stroke="' + GRID + '" stroke-width="1"/>';
    g += '<text x="' + (padL - 6) + '" y="' + (yy + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="' + MUTED + '">' + v.toFixed(o.decimals) + o.unit + "</text>";
  }
  g += '<line x1="' + padL + '" y1="' + y(0).toFixed(1) + '" x2="' + (w - padR) + '" y2="' + y(0).toFixed(1) + '" stroke="' + MUTED + '" stroke-width="1"/>';
  values.forEach((v, i) => {
    const bx = padL + slot * i + (slot - bw) / 2;
    const top = y(Math.max(v, 0));
    const bot = y(Math.min(v, 0));
    const fill = v < 0 ? CORAL : (i % 2 === 0 ? o.color : TEAL_LIGHT);
    g += '<rect x="' + bx.toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(2, bot - top).toFixed(1) + '" rx="3" fill="' + fill + '"/>';
    g += '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (top - 6).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + INK + '">' + v.toFixed(o.decimals) + o.unit + "</text>";
    g += '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (h - 8) + '" text-anchor="middle" font-size="11" fill="' + MUTED + '">' + esc(labels[i]) + "</text>";
  });
  return '<svg viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="Grafik batang">' + g + "</svg>";
}

// A horizontal bar chart for ranked lists (provinces, partners).
export function hbarChart(rows, opts) {
  const o = Object.assign({ width: 640, unit: "", color: TEAL, decimals: 1, max: null }, opts || {});
  const rowH = 30, padL = 170, padR = 64, padT = 6;
  const h = padT + rows.length * rowH + 8;
  const w = o.width;
  const hi = o.max !== null ? o.max : Math.max.apply(null, rows.map((r) => r.value)) * 1.08;
  let g = "";
  rows.forEach((r, i) => {
    const y = padT + i * rowH;
    const bw = Math.max(2, ((w - padL - padR) * r.value) / hi);
    const fill = i === 0 ? AMBER : (i % 2 === 0 ? o.color : TEAL_LIGHT);
    g += '<text x="' + (padL - 8) + '" y="' + (y + 15) + '" text-anchor="end" font-size="12" fill="' + INK + '">' + esc(r.name) + "</text>";
    g += '<rect x="' + padL + '" y="' + (y + 4) + '" width="' + bw.toFixed(1) + '" height="16" rx="3" fill="' + fill + '"/>';
    g += '<text x="' + (padL + bw + 6).toFixed(1) + '" y="' + (y + 17) + '" font-size="12" font-weight="700" fill="' + INK + '">' + r.value.toFixed(o.decimals) + o.unit + "</text>";
  });
  return '<svg viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="Grafik batang horizontal">' + g + "</svg>";
}

// A donut chart with a centre label and a legend list beside it.
export function donutChart(rows, opts) {
  const o = Object.assign({ size: 240, center: "", colors: null }, opts || {});
  const palette = o.colors || [TEAL, AMBER, TEAL_LIGHT, CORAL, "#7a9e7e", "#b08d4f", "#4a7a8c", "#8c6d9e", "#9aa39f"];
  const cx = o.size / 2, cy = o.size / 2, r = o.size / 2 - 14, inner = r * 0.62;
  const total = rows.reduce((a, b) => a + b.value, 0);
  let a0 = -Math.PI / 2;
  let paths = "";
  rows.forEach((row, i) => {
    const frac = row.value / total;
    const a1 = a0 + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    paths += '<path d="M ' + x0.toFixed(1) + " " + y0.toFixed(1) + " A " + r + " " + r + " 0 " + large + " 1 " + x1.toFixed(1) + " " + y1.toFixed(1) + " L " + xi1.toFixed(1) + " " + yi1.toFixed(1) + " A " + inner.toFixed(1) + " " + inner.toFixed(1) + " 0 " + large + " 0 " + xi0.toFixed(1) + " " + yi0.toFixed(1) + ' Z" fill="' + palette[i % palette.length] + '"/>';
    a0 = a1;
  });
  const legend = rows.map((row, i) =>
    '<li><span class="dot" style="background:' + palette[i % palette.length] + '"></span>' + esc(row.name) + ' <b>' + row.value.toFixed(1) + '%</b></li>'
  ).join("");
  return '<div class="donut-wrap"><svg viewBox="0 0 ' + o.size + " " + o.size + '" role="img" aria-label="Grafik donat">' + paths +
    '<text x="' + cx + '" y="' + (cy - 2) + '" text-anchor="middle" font-size="21" font-weight="800" fill="' + INK + '">' + esc(o.center) + "</text>" +
    '<text x="' + cx + '" y="' + (cy + 18) + '" text-anchor="middle" font-size="11" fill="' + MUTED + '">100% total</text></svg>' +
    '<ul class="legend">' + legend + "</ul></div>";
}
