const get = id => document.getElementById(id);
const plates = [
  {
    title: 'Tidal Forms', method: 'Two-colour relief',
    notes: 'A low sun, cut into strips by the swell. A study of how much movement two inks can hold.',
    alt: 'An orange sun setting into indigo waves carved in narrowing bands.',
    draw() {
      let shapes = '<circle cx="314" cy="205" r="148" fill="#fb4921"/>';
      // Cut each wave with a second contour. The gap grows towards the horizon.
      for (let i = 0; i < 37; i++) {
        const y = 236 + i * 14;
        const strip = [];
        for (let x = 0; x <= 500; x += 2) {
          const phase = x / 70 - i * .13;
          const top = y + (28 + i * .9) * Math.sin(phase) + 12 * Math.sin(x / 43 + i * .12);
          strip.push([x, top, 3 + i * .31 + 2.4 * Math.sin(phase + 2)]);
        }
        const edge = strip.map(([x, y]) => x + ',' + y.toFixed(1));
        const cut = strip.reverse().map(([x, y, h]) => x + ',' + (y + h).toFixed(1));
        shapes += '<polygon fill="#102f63" points="' + edge.concat(cut).join(' ') + '"/>';
      }
      return shapes;
    }
  },
  {
    title: 'Soft Fold', method: 'Stencil',
    notes: 'A sheet turns on its edge. Each new impression moves the crease half a step further to the right.',
    alt: 'Interleaved dark green and pink arcs folding around a single point.',
    draw() {
      let shapes = '<rect width="500" height="600" fill="#ffc0af"/>';
      for (let i = 0; i < 22; i++) {
        shapes += '<ellipse cx="250" cy="300" rx="134" ry="324" transform="rotate(' +
          i * 5 + ' 250 300)" stroke="#134939" stroke-width="5" fill="none"/>';
      }
      return shapes;
    }
  },
  {
    title: 'Half Tone', method: 'Screenprint',
    notes: 'One circular screen, printed twice. A shift in the second pass leaves a narrow crescent of bare paper.',
    alt: 'Offset black and golden discs, one solid and one made of a field of dots.',
    draw() {
      let shapes = '<circle cx="190" cy="222" r="210" fill="#ffb710"/>';
      for (let x = 0; x <= 500; x += 10) {
        for (let y = 0; y <= 600; y += 10) {
          if (Math.hypot(x - 304, y - 378) > 210) continue;
          const r = 3.8 + 2.8 * Math.cos((x + y) / 54);
          shapes += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#231d1c"/>';
        }
      }
      return shapes;
    }
  }
];

let current = 0;
const dialog = document.querySelector('dialog');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const art = get('art');
const previous = art.cloneNode(false);
previous.removeAttribute('id');
previous.setAttribute('aria-hidden', 'true');
art.before(previous);
let sequence = [];

function finishTurn() {
  sequence.forEach(animation => animation.cancel());
  sequence = [];
  previous.replaceChildren();
}
reduced.addEventListener('change', finishTurn);

// A slanted print pass uncovers the next plate under a single fixed grain layer.
function reveal(direction) {
  const ease = 'cubic-bezier(.46, .04, .14, 1)';
  const edge = direction > 0 ? 'polygon(0 0, 0 0, -16% 100%, 0 100%)'
    : 'polygon(116% 0, 100% 0, 100% 100%, 100% 100%)';
  const full = direction > 0 ? 'polygon(0 0, 116% 0, 100% 100%, 0 100%)'
    : 'polygon(0 0, 100% 0, 100% 100%, -16% 100%)';
  const pass = art.animate([{clipPath: edge}, {clipPath: full}], {duration: 680, easing: ease});
  pass.onfinish = () => {
    if (sequence[0] === pass) previous.replaceChildren();
  };
  sequence.push(pass);
  document.querySelectorAll('h1 > *, #notes').forEach((part, i) => {
    sequence.push(part.animate([
      {clipPath: 'inset(100% -20% -5% -20%)', transform: 'translateY(' + (direction * 32) + 'px)'},
      {clipPath: 'inset(-30% -20% -30% -20%)', transform: 'translateY(0)'}
    ], {duration: 430, delay: i * 55, fill: 'backwards', easing: ease}));
  });
}
function show(index) {
  const direction = index < current ? -1 : 1;
  finishTurn();
  const animate = !reduced.matches && art.animate;
  if (animate) previous.append(...art.childNodes);
  current = (index + plates.length) % plates.length;
  const plate = plates[current];
  const [first, last] = plate.title.split(' ');
  document.querySelector('h1').innerHTML = '<span>' + first + '</span> <em>' + last + '</em>';
  get('number').textContent = '0' + (current + 1);
  art.innerHTML = '<rect width="500" height="600" fill="#f6edcf"/>' + plate.draw();
  get('print').setAttribute('aria-label', plate.alt);
  get('notes').textContent = plate.notes;
  get('method').textContent = plate.method;
  get('upcoming').textContent = 'Next — ' + plates[(current + 1) % plates.length].title;
  if (animate) reveal(direction);
}
get('next').onclick = () => show(current + 1);
get('prev').onclick = () => show(current - 1);
get('index').onclick = () => {
  get('heading').textContent = 'Index';
  get('content').replaceChildren();
  plates.forEach((plate, i) => {
    const button = document.createElement('button');
    button.textContent = '0' + (i + 1) + '　' + plate.title;
    button.onclick = () => { show(i); dialog.close(); };
    get('content').append(button);
  });
  dialog.showModal();
};
get('about').onclick = () => {
  get('heading').textContent = 'Offprint';
  get('content').innerHTML = '<p>Studies in ink is a digital collection of three imaginary prints. Each plate uses geometry and a paper grain filter to explore a different printmaking process.</p>';
  dialog.showModal();
};
show(0);
