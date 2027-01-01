const byId = id => document.getElementById(id);
const dates = ['06/14', '06/15', '06/16', '06/17'];
const ports = ['白沙港', '青屿岛'];
const trips = [
  {at: 480, minutes: 35, name: '白鹭号', pier: 1},
  {at: 570, minutes: 50, name: '海风号', pier: 2},
  {at: 780, minutes: 35, name: '白鹭号', pier: 1},
  {at: 990, minutes: 50, name: '海风号', pier: 2}
];
const nav = document.querySelector('nav');
const dialog = document.querySelector('dialog');
let day = 0;
let reverse = false;

function time(minutes) {
  return [Math.floor(minutes / 60), minutes % 60].map(x => String(x).padStart(2, '0')).join(':');
}

function details(trip, start, end) {
  byId('date').textContent = dates[day] + ' · ' + trip.name;
  byId('detail').textContent = ports.join(' → ');
  const rows = [
    ['出发时间', time(start)], ['预计抵达', time(end)],
    ['登船口', (reverse ? 3 : trip.pier) + ' 号口'], ['停止检票', time(start - 5)]
  ];
  document.querySelector('dl').innerHTML = rows.map(([key, value]) =>
    '<div><dt>' + key + '</dt><dd>' + value + '</dd></div>').join('');
  dialog.showModal();
}

function update() {
  byId('from').textContent = ports[0];
  byId('to').textContent = ports[1];
  [...nav.children].forEach((b, i) => b.setAttribute('aria-pressed', i === day));
  const sailings = byId('sailings');
  sailings.replaceChildren();
  const available = day === 3 ? [] : trips;
  byId('heading').textContent = '出发班次 · ' + available.length;
  if (!available.length) {
    sailings.textContent = '当日班次尚未公布，请查看其他日期。';
    return;
  }
  available.forEach((trip, i) => {
    const start = trip.at + (reverse ? 60 : 0);
    const end = start + trip.minutes;
    const cancelled = day === 1 ? i === 0 : i === 2;
    const button = document.createElement('button');
    button.disabled = cancelled;
    button.innerHTML =
      '<span><time>' + time(start) + '</time><small>' + trip.name + '</small></span>' +
      '<span class="duration">' + trip.minutes + ' 分钟' +
      '<svg viewBox="0 0 56 8" aria-hidden="true"><path d="M1 6H54L48 1"/></svg></span>' +
      '<span><time>' + time(end) + '</time><small>预计到达</small></span>' +
      '<span class="state">' + (cancelled ? '停航' : '详情 ›') + '</span>';
    button.onclick = () => details(trip, start, end);
    sailings.append(button);
  });
}
dates.forEach((date, i) => {
  const button = document.createElement('button');
  button.innerHTML = ['周日', '周一', '周二', '周三'][i] + '<b>' + date + '</b>';
  button.onclick = () => { day = i; update(); };
  nav.append(button);
});
byId('reverse').onclick = () => { reverse = !reverse; ports.reverse(); update(); };
update();
