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
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const copyPath = document.querySelector('#copy path');
const copyShape = copyPath.getAttribute('d');
const checkShape = 'M4 12L10 18L21 6';
const morph = window.Morphicons?.createMorph(copyPath, copyShape, {reducedMotion: 'user'});
let feedbackTimer;
let copied = false;

function setCopyIcon(instant = false) {
  const d = copied ? checkShape : copyShape;
  if (!morph) copyPath.setAttribute('d', d);
  else if (instant) morph.set(d);
  else morph.morphTo(d, 'snappy');
}

reduced.addEventListener('change', () => {
  if (!reduced.matches) return;
  document.getAnimations().forEach(a => a.cancel());
  setCopyIcon(true);
});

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
  // Only animate the preview. The underlying SVG is ready to export immediately.
  if (reduced.matches || !drawing.animate) return;
  [...drawing.children].forEach((path, i) => {
    const t = i / (state.lines - 1);
    const angle = state.twist * t - 16;
    const scale = 1 - .57 * t;
    path.animate([
      {transform: 'rotate(' + (angle - 70) + 'deg) scale(.22)', opacity: 0},
      {transform: 'rotate(' + angle + 'deg) scale(' + scale + ')', opacity: 1}
    ], {duration: 480, delay: 240 * t, fill: 'backwards',
        easing: 'cubic-bezier(.22,.75,.25,1)'});
  });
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
  // The readout absorbs excess travel, leaving the native range and its value intact.
  input.onpointerdown = () => value.getAnimations().forEach(a => a.cancel());
  input.onpointermove = event => {
    if (!event.buttons || reduced.matches) return;
    const {left, right} = input.getBoundingClientRect();
    const excess = event.clientX - Math.min(right, Math.max(left, event.clientX));
    value.style.transform = 'translateX(' + 12 * Math.tanh(excess / 80) + 'px)';
  };
  input.onlostpointercapture = input.onpointercancel = input.onpointerup = () => {
    const transform = value.style.transform;
    value.style.transform = '';
    if (transform && !reduced.matches && value.animate) {
      value.animate([{transform}, {transform: 'translateX(0)'}],
        {duration: 280, easing: 'cubic-bezier(.15,1.65,.32,1)'});
    }
  };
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
function exportSource() {
  const copy = drawing.cloneNode(true);
  copy.setAttribute('width', 640);
  copy.setAttribute('height', 640);
  return new XMLSerializer().serializeToString(copy);
}
byId('copy').onclick = async () => {
  const button = byId('copy');
  if (button.getAttribute('aria-busy') === 'true') return;
  button.setAttribute('aria-busy', 'true');
  clearTimeout(feedbackTimer);
  try {
    await navigator.clipboard.writeText(exportSource());
    copied = true;
    byId('feedback').textContent = 'SVG copied';
  } catch {
    copied = false;
    byId('feedback').textContent = 'Copy unavailable. Use Export SVG.';
  }
  button.removeAttribute('aria-busy');
  setCopyIcon();
  feedbackTimer = setTimeout(() => {
    copied = false;
    setCopyIcon();
    byId('feedback').textContent = '';
  }, copied ? 1600 : 4000);
};
byId('save').onclick = () => {
  const svg = exportSource();
  const link = document.createElement('a');
  link.download = state.name.toLowerCase() + '.svg';
  link.href = URL.createObjectURL(new Blob([svg], {type: 'image/svg+xml'}));
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
};
select(0);
