'use strict';
const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
function select(selector, onSelect) {
  const buttons = all(selector);
  for (const button of buttons) {
    button.addEventListener('click', () => {
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      onSelect(button);
    });
  }
}
const viewer = one('#viewer');
const full = one('#full-shot');
function showImage(src, alt, label) {
  viewer.classList.remove('zoom');
  full.src = src;
  full.alt = alt;
  one('#viewer-title').textContent = label;
  viewer.showModal();
  one('.full').scrollTo(0,0);
}
all('.shot').forEach(button => button.addEventListener('click', () => {
  const image = button.querySelector('img');
  showImage(image.src,image.alt,button.dataset.caption);
}));
one('#close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', e => {
  if(e.target === viewer) viewer.close();
});
full.addEventListener('click', () => viewer.classList.toggle('zoom'));
one('#show-map').addEventListener('click', () => showImage('assets/system-desktop.png',
  'The example System map shows a paused worker, queued files and disconnected services.','System map in an offline test'));
const slots = {
  a:['18','Thursday','Α–Γ','Group Α–Γ takes the Thursday exam. The attached PDF stays in the course library.'],
  d:['19','Friday','Δ–Ω','Group Δ–Ω takes the Friday exam. The attached PDF stays in the course library.'],
  unknown:['?','','','The date stays in review until you choose a group. You can still study from the attached PDF.']
};
const notices = {
  en:['First midterm','Group Α–Γ sits the exam on Thursday, 18 March 2027 at 17:00.','Group Δ–Ω sits the exam on Friday, 19 March 2027 at 17:00.'],
  el:['Διενέργεια 1ης προόδου','Η ομάδα Α–Γ εξετάζεται την Πέμπτη 18 Μαρτίου 2027 στις 17:00.','Η ομάδα Δ–Ω εξετάζεται την Παρασκευή 19 Μαρτίου 2027 στις 17:00.']
};
select('[data-choice]', button => {
  const id=button.dataset.choice;
  const [day,weekday,group,reason]=slots[id];
  const pending=!group;
  one('.result').classList.toggle('pending',pending);
  one('#status').textContent=pending?'Needs review':'Source checked';
  one('#day').textContent=day;
  one('#date-label').textContent=pending?'Which group are you in?':weekday+' at 17:00';
  one('#reason').textContent=reason;
  all('[data-row]').forEach(row => row.classList.toggle('matched',row.dataset.row===id));
  all('.week span').forEach(entry => entry.classList.toggle('active',entry.textContent===day));
});
one('#lang').addEventListener('click',e=>{
  const copy=one('#notice-copy');
  copy.lang=copy.lang==='en'?'el':'en';
  const [title,a,d]=notices[copy.lang];
  one('#subject').textContent=title;
  one('[data-row=a]').textContent=a;
  one('[data-row=d]').textContent=d;
  e.currentTarget.textContent=copy.lang==='en'?'Ελληνικά':'English';
  e.currentTarget.setAttribute('aria-label',copy.lang==='en'?'Show notice in Greek':'Show notice in English');
});
const screens={
  updates:['Feed','Read an announcement with the deadline highlighted. Mark it done, put it aside or flag that it belongs to another group.','The Feed highlights the due date in an example exercise announcement.'],
  work:['Deadlines','The 30-day timeline shows the next exam and assignment. Each checked date links back to its source.','Next exam and assignment above a 30-day timeline.'],
  home:['Courses','Open a course to find its files, notices and deadlines. The demo shows the warning students see when a refresh is incomplete.','Course library with saved dates, file counts and new notices.'],
  system:['System','This offline example shows a stopped worker. The map makes it clear which jobs are queued and which services need attention.','An offline test of the System map showing queued files and disconnected services.']
};
let section='updates',device='desktop';
function switchScreen(){
  const [title,caption,alt]=screens[section];
  const screen=one('#pc-screen'), parent=one('#pc-view');
  const mobile=device==='mobile';
  screen.src='assets/'+section+'-'+device+'.png';
  screen.width=mobile?390:1366;
  screen.height=mobile?844:768;
  screen.alt=alt;
  parent.classList.toggle('narrow',mobile);
  parent.dataset.caption=title+(mobile?' on mobile web':' on Windows');
  one('#pc-caption').textContent=caption;
}
select('[data-pc]',b=>{section=b.dataset.pc; switchScreen()});
select('[data-device]',b=>{device=b.dataset.device; switchScreen()});
const practice=[
  ['Which unit measures force?',['Joule','Newton','Watt'],1,'A newton is the force that accelerates 1 kg by 1 m/s².'],
  ['A 2 kg object accelerates at 3 m/s². What is the net force?',['6 N','3 N','9 N'],0,'Multiply mass by acceleration. Two times three gives six newtons.'],
  ['The mass doubles while the net force stays constant. What happens to acceleration?',['Doubles','Same','Halves'],2,'Acceleration equals net force divided by mass. Twice the mass gives half the acceleration.']
];
let current=0;
const feedback=one('#feedback');
select('[data-answer]',button=>{
  const [,options,correct,why]=practice[current];
  const ok=Number(button.dataset.answer)===correct;
  feedback.textContent=(ok?'Correct. ':'The answer is '+options[correct]+'. ')+why;
  feedback.classList.toggle('good',ok);
});
one('#next').addEventListener('click',()=>{
  current=(current+1)%practice.length;
  const [question,options]=practice[current];
  one('#question').textContent=question;
  one('#counter').textContent=(current+1)+' of '+practice.length;
  all('[data-answer]').forEach((button,i)=>{
    button.setAttribute('aria-pressed','false');
    button.textContent=options[i];
  });
  feedback.classList.remove('good');
  feedback.textContent='Choose an answer to check it.';
  one('#next').textContent=current===practice.length-1?'Start again':'Next question';
  one('#question').setAttribute('tabindex','-1');
  one('#question').focus({preventScroll:true});
});
