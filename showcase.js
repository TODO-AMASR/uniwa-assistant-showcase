'use strict';

const $ = selector => document.querySelector(selector);
const groupExamples = {
  a: ['18 March', '17:00 · Hall A · Group Α–Γ'],
  b: ['19 March', '17:00 · Hall A · Group Δ–Ω'],
  none: ['Needs checking', 'The date stays off your calendar until you confirm your group.']
};

const captures = {
  mobile: {
    home: ['Courses', 'Each course shows the latest saved date and how many notices are new.'],
    work: ['Deadlines', 'The next exam and assignment appear above a timeline of the next 30 days.']
  },
  desktop: {
    work: ['Deadlines', 'The timeline groups exams and assignments by day. Each row links to the notice behind the date.'],
    updates: ['Feed', 'The original eClass announcement appears beside the queue of notices. The highlighted words show where the deadline came from.'],
    home: ['Courses', 'A saved date stays visible when eClass cannot refresh. A warning tells you when something may be missing.'],
    system: ['System', 'An offline test of the system map. It shows which connections are down and which tasks are waiting.']
  }
};

function bindChoices(key, select) {
  const buttons = Array.from(document.querySelectorAll('[data-' + key + ']'));
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
      select(button.dataset[key], index);
    });
  });
}

bindChoices('choice', group => {
  const [date, text] = groupExamples[group];
  $('#date').textContent = date;
  $('#entry').textContent = text;
  document.querySelectorAll('[data-match]').forEach(part => {
    part.classList.toggle('selected', part.dataset.match === group);
  });
});

for (const device of ['mobile', 'desktop']) {
  bindChoices(device, (id, index) => {
    const [title, description] = captures[device][id];
    const shot = $('#' + device + '-shot');
    const source = 'assets/' + id + '-' + device + '.png';
    const platform = device === 'mobile' ? 'mobile web' : 'Windows';
    const caption = title + ' on ' + platform + '. ' + description;
    shot.href = source;
    shot.dataset.caption = caption;
    const image = shot.querySelector('img');
    image.alt = caption;
    image.src = source;
    $('#' + device + '-description').textContent = description;
    if (device === 'desktop') $('#current').textContent = '0' + (index + 1) + ' / 04';
  });
}

const dialog = $('#lightbox');
const image = $('#dialog-image');
document.querySelectorAll('a[data-caption]').forEach(link => {
  link.addEventListener('click', event => {
    if (!dialog.showModal || event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    dialog.classList.toggle('landscape', link.href.endsWith('-desktop.png'));
    $('#open-full').href = link.href;
    image.src = link.href;
    image.alt = link.dataset.caption;
    $('#dialog-caption').textContent = link.dataset.caption;
    dialog.showModal();
    $('.close-dialog').focus();
  });
});
$('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
});
const oldAnchors = {workspace:'screens', calendar:'planner', feed:'planner', deadlines:'screens', study:'courses', system:'project', you:'about'};
const anchor = location.hash.slice(1);
if (Object.hasOwn(oldAnchors, anchor)) location.replace('#' + oldAnchors[anchor]);
