const byId = id => document.getElementById(id);
const palette = { Lime: '#c6f384', Coral: '#ff916f', Sky: '#8dd6fa', Gold: '#ffd277', Chalk: '#eeeeeb' };
const presets = [
  { name: 'Bloom', lobes: 3, depth: 65, twist: 78, lines: 84, weight: 1, ink: 'Lime' },
  { name: 'Ripple', lobes: 7, depth: 45, twist: 18, lines: 32, weight: 2, ink: 'Sky' },
  { name: 'Spindle', lobes: 2, depth: 92, twist: 140, lines: 64, weight: 1, ink: 'Coral' },
  { name: 'Halo', lobes: 5, depth: 16, twist: 90, lines: 72, weight: 1, ink: 'Chalk' },
  { name: 'Aster', lobes: 12, depth: 84, twist: 36, lines: 42, weight: 1.5, ink: 'Gold' }
];
let active = 0;
let state;
const drawing = byId('drawing');

// Resolve a ring into smooth Bézier arcs, then scale and rotate successive rings.
function render(svg, settings, thumbnail = false) {
  const {lobes, depth, twist, lines, weight, ink} = settings;
  const points = [];
  const steps = lobes * 12;
  for (let i = 0; i < steps; i++) {
    const a = i * 2 * Math.PI / steps;
    const radius = 300 - (1 - Math.cos(lobes * a)) * depth;
    points.push([Math.sin(a) * radius, -Math.cos(a) * radius]);
  }
  const coord = values => values.map(v => v.toFixed(2)).join(',');
  const midpoint = (i, j) => coord(points[i].map((v, k) => (v + points[j][k]) / 2));
  let d = 'M' + midpoint(steps - 1, 0);
  points.forEach((p, i) => { d += 'Q' + coord(p) + ' ' + midpoint(i, (i + 1) % steps); });
  d += 'Z';
  const n = thumbnail ? 12 : lines;
  const paths = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', d);
    path.setAttribute('transform', 'rotate(' + (twist * t - 16) + ') scale(' + (1 - .57 * t) + ')');
    paths.push(path);
  }
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', thumbnail ? 'currentColor' : palette[ink]);
  svg.setAttribute('stroke-width', thumbnail ? 9 : weight);
  svg.replaceChildren(...paths);
}

function update() {
  render(drawing, state);
  byId('title').textContent = state.name;
  byId('count').textContent = state.lines + ' paths';
  byId('status').textContent = Object.keys(state).some(k => state[k] !== presets[active][k]) ? 'Modified' : '';
  document.querySelectorAll('input').forEach(input => {
    input.value = state[input.id];
    byId(input.id + '-value').value = input.value + input.dataset.unit;
  });
  for (const b of byId('inks').children) b.setAttribute('aria-pressed', b.title === state.ink);
}
function select(index) {
  active = index;
  state = {...presets[index]};
  [...byId('library').children].forEach((b, i) => b.setAttribute('aria-pressed', i === active));
  update();
}

presets.forEach((preset, i) => {
  const button = document.createElement('button');
  button.innerHTML = '<svg viewBox="-320 -320 640 640" aria-hidden="true"></svg><span>' + preset.name + '</span>';
  button.setAttribute('aria-label', preset.name);
  render(button.firstChild, preset, true);
  button.onclick = () => select(i);
  byId('library').append(button);
});

function slider(id, name, min, max, step = 1, unit = '') {
  const label = document.createElement('label');
  label.htmlFor = id;
  label.textContent = name;
  const value = document.createElement('output');
  value.id = id + '-value';
  value.htmlFor.add(id);
  label.append(value);
  const input = document.createElement('input');
  Object.assign(input, {type: 'range', id, min, max, step});
  input.dataset.unit = unit;
  input.setAttribute('aria-label', name);
  input.oninput = () => { state[id] = input.valueAsNumber; update(); };
  byId(id === 'weight' ? 'stroke' : 'params').append(label, input);
}
slider('lobes', 'Lobes', 2, 14);
slider('depth', 'Depth', 0, 100, 1, '%');
slider('twist', 'Twist', -180, 180, 1, '°');
slider('lines', 'Lines', 8, 144);
slider('weight', 'Width', .5, 4, .25);
for (const [name, color] of Object.entries(palette)) {
  const button = document.createElement('button');
  button.type = 'button';
  button.title = name;
  button.setAttribute('aria-label', name);
  button.style.setProperty('--ink', color);
  button.onclick = () => { state.ink = name; update(); };
  byId('inks').append(button);
}
byId('reset').onclick = () => select(active);
byId('save').onclick = () => {
  const copy = drawing.cloneNode(true);
  copy.setAttribute('width', 640);
  copy.setAttribute('height', 640);
  const svg = new XMLSerializer().serializeToString(copy);
  const link = document.createElement('a');
  link.download = state.name.toLowerCase() + '.svg';
  link.href = URL.createObjectURL(new Blob([svg], {type: 'image/svg+xml'}));
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
};
select(0);
