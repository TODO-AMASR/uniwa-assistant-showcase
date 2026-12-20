'use strict';
const $ = selector => document.querySelector(selector);
const screens = {
  work: ['Deadlines', 'The timeline shows which exams and assignments fall in the same week. Each date links to the original notice.'],
  updates: ['Feed', 'The announcement stays next to the extracted deadline. Highlighted words show exactly where the date came from.'],
  home: ['Courses', 'The course library groups files, announcements and dates by subject. The warning shows what happens when eClass cannot refresh.'],
  system: ['System', 'In this offline test, the system map shows which connections are down and which tasks are waiting.']
};
const dates = {
  a: ['18 March', '17:00 · Hall A · Group Α–Γ'],
  b: ['19 March', '17:00 · Hall A · Group Δ–Ω'],
  none: ['Needs checking', 'The planner waits for a group before adding the exam.']
};
function select(key, update) {
  const buttons = [...document.querySelectorAll('button[data-' + key + ']')];
  for (const button of buttons) {
    button.addEventListener('click', () => {
      buttons.forEach(b => b.setAttribute('aria-pressed', b === button ? 'true' : 'false'));
      update(button.dataset[key]);
    });
  }
}
function changeScreen(id) {
  const [title, caption] = screens[id];
  for (const device of ['desktop','mobile']) {
    const link = $('.shot.' + device);
    const img = link.querySelector('img');
    const label = title + ' on ' + link.dataset.zoom;
    link.setAttribute('aria-label', 'Enlarge ' + label);
    link.href = 'assets/' + id + '-' + device + '.png';
    img.alt = label + '. ' + caption;
    img.src = link.href;
  }
  $('#caption').textContent = caption;
}
select('screen', changeScreen);
select('choice', group => {
  const [date, text] = dates[group];
  $('#date').textContent = date;
  $('#entry').textContent = text;
  document.querySelectorAll('[data-match]').forEach(part => part.classList.toggle('selected',part.dataset.match === group));
});
const modal = $('#lightbox');
const image = $('#dialog-image');
for (const link of document.querySelectorAll('[data-zoom]')) {
  link.addEventListener('click', e => {
    if (!modal.showModal || e.altKey || e.ctrlKey || e.shiftKey || e.metaKey) return;
    e.preventDefault();
    $('#open-full').href = link.href;
    const label = link.getAttribute('aria-label')?.replace(/^Enlarge /, '') || link.dataset.zoom;
    $('#dialog-title').textContent = label;
    image.alt = link.querySelector('img')?.alt || label;
    image.src = link.href;
    modal.showModal();
    $('#close').focus();
  });
}
$('#close').addEventListener('click', () => modal.close());
modal.addEventListener('click', event => {
  const r = modal.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) modal.close();
});
const oldLinks = {workspace:'screens',calendar:'planner',feed:'screens',deadlines:'screens',study:'courses',system:'screens',you:'about',project:'about'};
const anchor = location.hash.slice(1);
if (Object.hasOwn(oldLinks, anchor)) {
  if (anchor === 'feed' || anchor === 'system') $('[data-screen="' + (anchor === 'feed' ? 'updates' : 'system') + '"]').click();
  location.replace('#' + oldLinks[anchor]);
}
