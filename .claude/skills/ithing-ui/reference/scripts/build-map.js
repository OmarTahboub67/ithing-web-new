// Builds a static SVG map of the Levant/Gulf region from Natural Earth (world-atlas).
const fs = require('fs');
const topo = require('topojson-client');
const world = JSON.parse(fs.readFileSync(require.resolve('world-atlas/countries-50m.json')));
const countries = topo.feature(world, world.objects.countries).features;

const W = 600, H = 600;
const lon0 = 31, lon1 = 60;           // horizontal extent
const latC = 28.6;                    // vertical centre
const rad = d => d * Math.PI / 180;
const merc = lat => Math.log(Math.tan(Math.PI / 4 + rad(lat) / 2));
const k = W / rad(lon1 - lon0);
const yC = merc(latC);
const P = ([lon, lat]) => [k * rad(lon - lon0), H / 2 - k * (merc(lat) - yC)];

const fmt = n => (Math.round(n * 10) / 10).toString();
function ringPath(ring) {
  let out = [], last = null;
  for (const c of ring) {
    const q = P(c); const p = [Math.min(W + 30, Math.max(-30, q[0])), Math.min(H + 30, Math.max(-30, q[1]))];
    if (last && Math.hypot(p[0] - last[0], p[1] - last[1]) < 2.2) continue;
    out.push(p); last = p;
  }
  if (out.length < 3) return '';
  // skip rings fully outside the view
  const xs = out.map(p => p[0]), ys = out.map(p => p[1]);
  if (Math.max(...xs) < -20 || Math.min(...xs) > W + 20 || Math.max(...ys) < -20 || Math.min(...ys) > H + 20) return '';
  return 'M' + out.map(p => fmt(p[0]) + ' ' + fmt(p[1])).join('L') + 'Z';
}
function geomPath(g) {
  const polys = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
  return polys.map(poly => poly.map(ringPath).join('')).join('');
}
const HL = new Set(['Jordan', 'United Arab Emirates']);
let land = '', hl = '';
for (const f of countries) {
  const d = geomPath(f.geometry);
  if (!d) continue;
  if (HL.has(f.properties.name)) hl += d; else land += d;
}
const amman = P([35.93, 31.95]), dubai = P([55.27, 25.2]);
const out = { land, hl, amman: amman.map(v => +fmt(v)), dubai: dubai.map(v => +fmt(v)),
  labels: {
    red: P([37.2, 23.2]), gulf: P([51.2, 27.6]), med: P([32.6, 33.6]),
    jordan: P([37.0, 30.6]), uae: P([54.2, 23.5]), saudi: P([44.5, 23.8])
  } };
fs.writeFileSync('map.json', JSON.stringify(out));
console.log('land', land.length, 'hl', hl.length, out.amman, out.dubai, JSON.stringify(out.labels));
