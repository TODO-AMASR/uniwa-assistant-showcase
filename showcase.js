'use strict';
// A self-contained, fictional semester. Every change stays in this tab.
const $ = s => document.querySelector(s);
const escapeText = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const paths = {
  Feed:'M4 5a15 15 0 0 1 15 15M4 12a8 8 0 0 1 8 8M6 19a1 1 0 1 1-2 0 1 1 0 0 1 2 0',
  Deadlines:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  Courses:'M4 3h7l1 1 1-1h7q1 0 1 1v16q0 1-1 1h-7l-1 1-1-1H4q-1 0-1-1V4q0-1 1-1M12 4v17',
  Study:'M10 3l2.4 7L19 12l-6.6 2-2.4 7-2.4-7L1 12l6.6-2zM18 2v6m-3-3h6M4 17v4m-2-2h4',
  System:'M10 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0M3 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0M17 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 7v5H5v4m7-4h7v4',
  You:'M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M4 21q0-6 5-6h6q5 0 5 6',
  date:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18',
  sun:'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
  moon:'M20 15a9.5 9.5 0 0 1-11-12A9.5 9.5 0 1 0 20 15Z',
  screens:'M4 4h16q1 0 1 1v11H3V5q0-1 1-1M8 20h8m-4-4v4',
  menu:'M4 6h16M4 12h16M4 18h16', close:'M5 5l14 14M5 19L19 5', plus:'M4 12h16M12 4v16',
  left:'M15 5l-7 7 7 7', right:'M9 5l7 7-7 7', check:'M21 12a9 9 0 1 0-18 0 9 9 0 1 0 18 0M8 12l3 3 5-6',
  find:'M17 10a7 7 0 1 0-14 0 7 7 0 1 0 14 0M15 15l6 6',time:'M21 12a9 9 0 1 0-18 0 9 9 0 1 0 18 0M12 7v6l3 1'
};
const icon=(name,size=18)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
const btn=(action,body,cls='',attrs='')=>`<button type="button" class="${cls}" data-action="${action}" ${attrs}>${body}</button>`;
const ib=(cmd,shape,title)=>btn(cmd,icon(shape),'icon',`aria-label="${title}" title="${title}"`);
const tabs=(prefix,values,selected)=>`<div class="tabs">${values.map(([id,text])=>btn(prefix+':'+id,text,'',`aria-pressed="${id===selected}"`)).join('')}</div>`;
const search=(id,hint,value='')=>`<label class="search">${icon('find')}<input type="search" value="${escapeText(value)}" id="${id}" aria-label="${hint}" placeholder="${hint}"></label>`;
const base=Date.UTC(2027,2,16),ms=86400000;
const date=i=>new Date(base+i*ms);
const offset=d=>Math.round((d-base)/ms);
const fmt=(i,opts={weekday:'short',day:'numeric',month:'short',year:'numeric'})=>date(i).toLocaleDateString('en-GB',{...opts,timeZone:'UTC'});
const short=i=>fmt(i,{day:'numeric',month:'short'});
const iso=i=>date(i).toISOString().slice(0,10);
const courses=[
  ['CAD/CAM','CAD/CAM','3D modelling workshop','Lab 2.04','Sketch constraints and part drawings','Fully constrain the sketch before exporting the profile. Check the scale and units on the drawing.'],
  ['Physics II','Φυσική ΙΙ','Lecture','Hall B','Newton’s second law','The net force on an object equals its mass times its acceleration. Use kilograms, metres and seconds.'],
  ['Numerical Analysis','Αριθμητική Ανάλυση','Problem session','Room 1.12','Root finding','The bisection method starts with a continuous function whose values have opposite signs at the two endpoints.'],
  ['Electronics','Ηλεκτρονική','Circuits lab','Lab 1.07','Voltage dividers','For two series resistors the same current passes through both. The voltage drop across each is proportional to its resistance.'],
  ['Optimisation Methods','Μέθοδοι Βελτιστοποίησης','Lecture','Hall A','Linear programming','Draw the feasible region, then compare the objective at its vertices. Check for an unbounded problem.'],
  ['Strength of Materials','Αντοχή Υλικών','Mechanics tutorial','Room 3.11','Tensile stress','Average normal stress is the axial force divided by the original cross-sectional area.'],
  ['Product Design','Σχεδιασμός Προϊόντων','Design studio','Studio 3','Process selection','Relate the part geometry to the manufacturing process. For a printed part, consider its orientation, supports and clearances.']
];
const concise=['CAD/CAM','Physics II','Num. Analysis','Electronics','Optimisation','Materials','Product Design'];
const tiny=['CAD','Physics','Num.','Circuits','Opt.','Mech.','Design'];
const lessons=[[1,5,'09:00','11:00'],[1,3,'13:00','15:00'],[2,1,'09:00','11:00'],[2,0,'12:00','15:00'],[2,4,'16:00','18:00'],[3,2,'10:00','12:00'],[4,6,'13:00','16:00'],[5,0,'10:00','12:00'],[5,5,'13:00','15:00']];
const deadlines=[
  [-5,3,'Assignment','Circuit analysis','20:00','Submit the voltage divider measurements.'],
  [1,2,'Assignment','Problem set 4','23:59','Upload your solutions to problems 1–5 as one PDF.'],
  [2,1,'Exam','Mechanics midterm','11:00','The midterm covers forces and motion. Bring a calculator.','Hall B'],
  [4,0,'Assignment','Assembly drawing','18:00','Submit the assembly drawing and an exploded view.'],
  [6,3,'Assignment','Lab report 3','20:00','Include your measurements and circuit diagram.'],
  [8,6,'Assignment','Packaging prototype','14:00','Bring a folded prototype and the flat pattern to the studio.','Studio 3'],
  [10,5,'Exam','Stress and strain','16:00','The written exam covers axial loads and deformation.','Hall C'],
  [13,0,'Assignment','Toolpath exercise','19:00','Upload a screenshot of the CAM simulation.'],
  [15,2,'Assignment','Problem set 5','23:59','Compare two root-finding methods.'],
  [20,1,'Assignment','Lab worksheet','18:00','Add the acceleration graphs to the worksheet.'],
  [23,3,'Exam','Circuits midterm','14:00','Review series and parallel circuits.','Hall D']
].map(([day,course,kind,title,time,note,room],i)=>({id:'w'+i,day,course,kind,title,time,note,room}));
const groupExam={id:'group',course:4,kind:'Exam',title:'Linear programming midterm',time:'17:00',room:'Hall A',note:'Group Α–Γ takes the midterm on Thursday 18 March. Group Δ–Ω takes it on Friday 19 March. Both sittings begin at 17:00 in Hall A.'};
const groups=['Unassigned','Α–Γ','Δ–Ω'];
const feedIds=['w1','group','w2','w3','w4','w5'];
let group=0,day=0,personal=[],seq=0,active='w1',feedMode='inbox',screen='work',device=matchMedia('(max-width:660px)').matches?'mobile':'desktop';
let view='calendar',status='upcoming',query='',filter='all',kind='all',order='asc',question=0,answer=-1;
const done=new Set(), modal=$('#modal');
function work(){
  return deadlines.concat({...groupExam,day:[null,2,3][group]}).sort(sortByDate);
}
function sortByDate(a,b){return (a.day??999)-(b.day??999)||a.time.localeCompare(b.time)}
function timetable(i){
  if(i< -15||i>45||i===9)return [];
  return lessons.filter(([weekday])=>weekday===date(i).getUTCDay()).map(([,course,time,end])=>{
    const [,,title,room]=courses[course];
    return {id:'t'+i+'_'+course,day:i,course,title,room,time,end,kind:title.toLowerCase().includes('lab')||[0,6].includes(course)?'Lab':'Class'};
  });
}
const events=i=>[...timetable(i),...work().filter(e=>e.day===i),...personal.filter(e=>e.day===i)].sort(sortByDate);
const name=e=>e.kind==='Personal'?e.title:courses[e.course][0];
const findEvent=id=>id.startsWith('t')?timetable(Number(id.slice(1).split('_')[0])).find(e=>e.id===id):[...work(),...personal].find(e=>e.id===id);
const labelDate=e=>e.day===null?'Group needed':fmt(e.day)+' · '+e.time;
const tone=e=>e.kind.toLowerCase();
const pages={feed:'Feed',calendar:'Deadlines',deadlines:'Deadlines',courses:'Courses',study:'Study',system:'System',you:'You'};
const links=['feed','deadlines','courses','study','system','you'];
function navigation(){
  return `<img src="assets/mark.svg" alt="" width="54" height="54">${links.map(id=>btn('go:'+id,icon(pages[id],20)+pages[id]+(id==='feed'&&done.size<feedIds.length?`<b>${feedIds.length-done.size}</b>`:''),'railitem',pages[id]===pages[view]?'aria-current="page"':'')).join('')}`;
}
function render(){
  const dark=document.documentElement.dataset.theme==='dark';
  const sub=pages[view]==='Deadlines'?tabs('go',[['deadlines','Assignments &amp; exams'],['calendar','Calendar']],view):'';
  const body={calendar:calendarView,deadlines:workView,feed:feedView,courses:courseView,study:studyView,system:systemView,you:aboutView}[view]();
  $('#shell').innerHTML=`<nav class="rail" aria-label="University planner">${navigation()}</nav>
    <header class="top">${ib('menu','menu','Open navigation')}<h1>${pages[view]}</h1>${sub}
      <div class="tools">${btn('go:you','<strong>UNIWA Assistant</strong><small>University planner · Demo</small>','brand')}
      ${ib('theme',dark?'sun':'moon',dark?'Light theme':'Dark theme')}
      ${btn('gallery',icon('screens',16)+'<span>App screens</span>','screens','aria-label="App screens"')}</div>
    </header><main id="content" tabindex="-1">${body}</main>
    <footer>UNIWA Assistant · University planner <span>Independent demo by Theodor Amasralis · Fictional data</span>
      <a href="https://github.com/TODO-AMASR/uniwa-assistant-showcase">GitHub</a></footer>`;
}
function go(next){
  if(modal.open)modal.close();
  view=next;
  if(location.hash!=='#'+next)history.pushState(null,'','#'+next);
  render(); window.scrollTo(0,0);
}
function onRoute(){
  if(location.hash==='#content')return;
  if(modal.open)modal.close();
  const key=location.hash.slice(1);
  view=Object.hasOwn(pages,key)?key:'calendar';
  render();
  if(['workspace','screens'].includes(key))gallery();
}
function glance(e){
  const exam=e.kind==='Exam';
  return `<article class="panel glance ${tone(e)}">
    <div class="count"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" pathLength="100" stroke-dasharray="${e.day*5} 100"/></svg>
    <strong>${e.day}d</strong><small>${Number(e.time.slice(0,2))} h left</small></div>
    <div class="grow"><small>Next ${tone(e)}</small><h3>${name(e)}</h3><span class="muted">${e.title}</span><div class="when">${fmt(e.day)} <span>${e.time}</span></div></div>
    ${exam?btn('go:study',icon('Study',16)+'Study now','primary'):btn('event:'+e.id,'View notice')}</article>`;
}
const summaries=()=>`<div class="overview">${['Exam','Assignment'].map(t=>glance(work().find(e=>e.day>0&&e.kind===t))).join('')}</div>`;
const legend=()=>`<div class="legend">${['Class','Lab','Exam','Assignment',...(personal.length?['Personal']:[])].map(k=>`<span class="${k.toLowerCase()}"><i></i>${k}</span>`).join('')}</div>`;
function agendaEntry(e,includeDate=false){
  return btn('event:'+e.id,`<span class="bar"></span><span class="grow"><small>${includeDate?short(e.day)+' · ':''}${e.time}${e.end?' – '+e.end:''} · <span class="ink">${e.kind}</span></small><strong>${name(e)}</strong><small>${e.kind==='Personal'?'Local entry':e.title}${e.room?' · '+e.room:''}</small></span>${icon('right',15)}`,'entry '+tone(e));
}
function calendarView(){
  const d=date(day),month=d.getUTCMonth(),year=d.getUTCFullYear(),first=offset(Date.UTC(year,month,1));
  const start=first-(date(first).getUTCDay()+6)%7;
  const length=Math.ceil((offset(Date.UTC(year,month+1,1))-start)/7)*7;
  const daily=events(day);
  const grid=Array.from({length},(_,i)=>{
    const n=start+i,list=events(n);
    const marks=list.slice(0,3).map(e=>`<span class="mark ${tone(e)}"><i></i><span title="${name(e)}">${e.kind==='Personal'?e.title:concise[e.course]}</span></span>`).join('');
    return btn('day:'+n,`<span class="number">${date(n).getUTCDate()}</span><div class="marks">${marks}${list.length>3?`<small>+${list.length-3}</small>`:''}</div>`,
      'day'+(date(n).getUTCMonth()===month?'':' outside')+(n===0?' today':''),
      `aria-label="${fmt(n)}, ${list.length} ${list.length===1?'event':'events'}" aria-pressed="${n===day}"`);
  }).join('');
  return `<div class="calendar">
    <div class="panel month">
      <div class="row heading"><h2>${icon('date',19)}${fmt(day,{month:'long',year:'numeric'})}</h2>
      <div class="row">${btn('day:0','Today','link')+ib('month:-1','left','Previous month')+ib('month:1','right','Next month')}</div></div>
      <div class="grid">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(s=>`<div class="weekday">${s}</div>`).join('')}${grid}</div>
      <div class="row below">${legend()}<small>Athens time</small></div>
    </div>
    <section class="panel side">
      <div class="row heading"><div><small>${day===0?'Today · ':''}Demo timetable</small><h2>${fmt(day,{weekday:'long',day:'numeric',month:'long'})}</h2></div>
      ${btn('add',icon('plus',16)+'Add entry','primary')}</div>
      <div class="agenda">${daily.map(e=>agendaEntry(e)).join('')||'<p class="empty">No events scheduled.</p>'}</div>
      <div class="review">
        <small>Calendar changes</small>
        <h3>Optimisation Methods</h3>
        <p>${group?'Midterm · '+short(group+1)+' at 17:00 · Group '+groups[group]:'The midterm has two dates. Choose your group to add the right one.'}</p>
        ${btn('event:group',group?'Change group':'Review notice','link')}
      </div>
    </section>
  </div>${summaries()}`;
}
function timeline(){
  const next=work().filter(e=>e.day!==null&&e.day>=0&&e.day<=30), byDay=[...new Set(next.map(e=>e.day))];
  return `<div class="panel timeline"><div class="row"><small>Next 30 days · ${next.filter(e=>e.day<7).length} in the next 7 days</small><small>${next.filter(e=>e.kind==='Exam').length} exams · ${next.filter(e=>e.kind==='Assignment').length} assignments</small></div>
  <div class="axis">${byDay.map((n,j)=>{
    const entries=next.filter(e=>e.day===n),e=entries[0];
    const gap=Math.min(n-(byDay[j-2]??-3), (byDay[j+2]??32)-n);
    const description=short(n)+', '+entries.map(name).join(', ');
    const title=entries.length>1?entries.length+' due':gap<=2?tiny[e.course]:concise[e.course];
    return btn('openDay:'+n,`<span>${title}</span><i></i>`,'pin '+tone(e)+' alt'+j%2,`style="left:${(n+1)*100/32}%;width:${Math.min(gap,4)*100/32}%" aria-label="${description}" title="${description}"`);
  }).join('')}${[1,8,15,22,29].map(n=>`<small style="left:${(n+1)*100/32}%">${short(n)}</small>`).join('')}</div></div>`;
}
const matchStatus=(e,key)=>({upcoming:e.day!==null&&e.day>=0,review:e.day===null,past:e.day<0,all:true})[key];
function workRows(){
  const rows=work().filter(e=>matchStatus(e,status)&&(filter==='all'||e.course===Number(filter))&&(kind==='all'||kind===e.kind)&&
    [name(e),e.title,e.note,e.kind,courses[e.course][1],'eClass'].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  if(order==='desc')rows.reverse();
  return `<div class="meta">${rows.length} ${rows.length===1?'entry':'entries'} · Athens time · 16 Mar 2027</div>
    <div class="panel listing"><div class="tablehead"><span>Course / assessment</span><span>Date &amp; time</span><span>Verification</span><span>Source</span></div>
    ${rows.map(e=>btn('event:'+e.id,`<span><small>${name(e)} &nbsp; ${e.kind}</small><strong>${e.title}</strong></span>
    <span>${e.day===null?'18 or 19 Mar':fmt(e.day)}<small>${e.time} · Athens</small></span>
    <span class="${e.day===null?'warn':'ok'}">${icon(e.day===null?'time':'check',14)} ${e.day===null?'Choose group':'Source checked'}</span>
    <span class="blue">eClass<small>Original notice</small></span>`,'workrow')).join('')||`<div class="empty">No matching deadlines. ${btn('clear','Show all work','link')}</div>`}</div>`;
}
function dropdown(id,title,items,selected){
  return `<select id="${id}" aria-label="${title}">${items.map(([v,label])=>`<option value="${v}" ${String(v)===selected?'selected':''}>${label}</option>`).join('')}</select>`;
}
function workView(){
  return `${summaries()}${timeline()}<div class="filters">${search('workquery','Find an assignment, exam or source…',query)}
    ${dropdown('coursefilter','Filter by course',[['all','All courses'],...courses.map(([n],i)=>[i,n])],filter)}
    ${dropdown('kindfilter','Filter by type',[['all','Exams & assignments'],['Assignment','Assignments'],['Exam','Exams']],kind)}</div>
    <div class="row options"><div class="under">${[['upcoming','Upcoming'],['review','Needs checking'],['past','Past'],['all','All work']].map(([key,title])=>btn('status:'+key,title+' <small>'+work().filter(e=>matchStatus(e,key)).length+'</small>','',`aria-pressed="${status===key}"`)).join('')}</div>
    ${dropdown('order','Sort',[['asc','Nearest date'],['desc','Latest date']],order)}</div><div id="results">${workRows()}</div>`;
}
function notice(e){
  return `<small>eClass · ${courses[e.course][1]} · Sample notice</small>
    <h3>${name(e)}</h3>
    <p class="blue">${labelDate(e)}${e.room?' · '+e.room:''}</p>
    ${e.id==='group'?`<blockquote lang="el">Η πρόοδος θα γίνει στις <em class="${group===1?'chosen':''}">18 Μαρτίου για την ομάδα Α–Γ</em> και στις <em class="${group===2?'chosen':''}">19 Μαρτίου για την ομάδα Δ–Ω</em>, στις 17:00 στην αίθουσα Α.</blockquote>
    <p>${e.note}</p><p><strong>Choose your group</strong></p>
    ${tabs('group',groups.map((v,i)=>[i,v]),group)}
    <p class="${group?'ok':'warn'}">${group?'Added to your demo calendar for '+short(e.day)+'.':'No date added yet.'}</p>`:`<p>${e.note}</p>`}
    ${e.day!==null?btn('openDay:'+e.day,icon('date',16)+'Show in calendar'):''}`;
}
function feedView(){
  const ids=feedIds.filter(id=>done.has(id)===(feedMode==='done'));
  if(!ids.includes(active))active=ids[0];
  const e=active&&findEvent(active);
  return `<div class="feedtools">${tabs('box',[['inbox','For you · '+(feedIds.length-done.size)],['done','Done · '+done.size]],feedMode)}</div>
    ${e?`<div class="two"><section class="panel feature"><h2>${e.title}</h2>${notice(e)}<div class="actions">
    ${btn('done:'+e.id,done.has(e.id)?'Move to inbox':'Mark as done','primary')}<small>Only the notice moves. Calendar dates stay in place.</small></div></section>
    <section class="panel aside"><h3>Announcements</h3>${ids.map(id=>{
      const item=findEvent(id);
      return btn('select:'+id,`<small>${name(item)}</small><strong>${item.title}</strong><small class="ink">${labelDate(item)}</small>`,'notice '+tone(item),`aria-pressed="${id===active}"`);
    }).join('')}</section></div>`:`<div class="panel empty">No notices here. ${btn('box:'+(feedMode==='done'?'inbox':'done'),feedMode==='done'?'Go to inbox':'View completed notices','link')}</div>`}`;
}
function courseView(){
  return `<div class="row lead"><h2>Your courses <small>${courses.length}</small></h2>${search('coursequery','Find a course…')}</div>
    <div class="two"><div><div class="tiles">${courses.map(([title,greek],i)=>{
      const next=work().find(e=>e.course===i&&e.day!==null&&e.day>=0);
      return btn('course:'+i,`${icon('Courses')}<span class="grow"><strong>${title}</strong><small>${i===0?courses[i][2]:greek}</small><small class="warn">${next?short(next.day)+' · '+next.title:'Exam group needed'}</small></span>${icon('right',15)}`,'panel course');
    }).join('')}</div><p id="none" hidden>No matching courses.</p></div>
    <section class="panel aside"><h3>${icon('date')} Next verified dates</h3>${work().filter(e=>e.day>0).slice(0,5).map(e=>agendaEntry(e,true)).join('')}</section></div>`;
}
function courseDetail(i){
  const [title,greek,lesson,room,material,excerpt]=courses[i];
  show(title,`${i===0?'':`<p>${greek}</p>`}<small>Weekly timetable · ${room}</small>
    ${lessons.filter(l=>l[1]===i).map(([d,c,a,b])=>`<p>${fmt(d-2,{weekday:'long'})} · ${a} – ${b} · ${lesson}</p>`).join('')}
    <h3>Course material</h3><details><summary>${material}</summary><p>${excerpt}</p></details>
    <h3>Assignments &amp; exams</h3>${work().filter(e=>e.course===i).map(e=>btn('event:'+e.id,`<strong>${e.title}</strong><small>${labelDate(e)}</small>`,'notice')).join('')}`);
}
const quiz=[
  ['Which unit measures force?',['Joule','Newton','Watt'],1,'A newton accelerates a mass of 1 kg at 1 m/s².'],
  ['A 2 kg object accelerates at 3 m/s². What is the net force?',['6 N','3 N','9 N'],0,'Multiply mass by acceleration. Two times three gives six newtons.'],
  ['Mass doubles while the net force stays constant. What happens to acceleration?',['Doubles','Stays the same','Halves'],2,'Acceleration equals net force divided by mass. Twice the mass gives half the acceleration.']
];
function studyView(){
  const [prompt,choices,correct,why]=quiz[question];
  return `<div class="two"><section class="panel feature"><small>Physics II · Quick study · ${question+1} of ${quiz.length}</small>
    <h2>${prompt}</h2><div class="choices">${choices.map((c,i)=>btn('answer:'+i,c,'',`aria-pressed="${answer===i}"`)).join('')}</div>
    <p aria-live="polite">${answer<0?'Choose an answer to check it.':(answer===correct?'<strong class="ok">Correct.</strong> ':'The answer is '+choices[correct]+'. ')+why}</p>
    ${btn('next',question===quiz.length-1?'Start again':'Next question','primary')}</section>
    <section class="panel aside"><h3>Upcoming exams</h3>${work().filter(e=>e.kind==='Exam'&&e.day>0).map(e=>agendaEntry(e,true)).join('')}</section></div>`;
}
const captures={
 work:['Deadlines','Countdowns, the 30-day timeline and the source for each assessment.'],
 updates:['Feed','An eClass announcement with the extracted date and the actions that still need a decision.'],
 home:['Courses','The course library keeps saved dates visible when an eClass refresh is incomplete.'],
 system:['System','An offline test with a stopped worker and queued files.']
};
function galleryBody(){
  return `<div class="gallerybar">${tabs('capture',Object.entries(captures).map(([k,[v]])=>[k,v]),screen)}
    ${tabs('device',[['desktop','Windows'],['mobile','Mobile web']],device)}</div>
    <a class="capture" href="assets/${screen}-${device}.png" target="_blank" rel="noopener" aria-label="View full-size screenshot in a new tab"><img class="${device}" src="assets/${screen}-${device}.png" alt="UNIWA Assistant v4 · ${captures[screen][0]} on ${device==='desktop'?'Windows':'mobile web'}"></a>
    <p class="caption">${captures[screen][1]} <span class="muted">Fictional data · Select the image for full size.</span></p>`;
}
function gallery(){
  show('App screens · v4',galleryBody(),'wide');
}
function systemView(){
  return `<div class="row lead"><h2>App screens · v4</h2><small>Offline demo · No university account connected</small></div>
  <div class="panel screensbox">${galleryBody()}</div>`;
}
function aboutView(){
  return `<div class="two"><article class="panel feature"><small>University planner · Independent student project</small><h2>UNIWA Assistant</h2>
  <p>I built UNIWA Assistant to plan my semester at the University of West Attica. My timetable sits alongside eClass notices, course materials and deadlines. When an exam date depends on a lab group, I can check the original announcement before adding it.</p>
  <p>In this demo, try the Optimisation Methods notice, pick a group and see where the exam lands in March. You can also add a personal entry to any day.</p>
  <div class="row links">${btn('event:group','Review notice','primary')+btn('gallery','App screens')}</div>
  <div class="actions"><strong>Theodor Amasralis</strong><a href="https://github.com/TODO-AMASR">GitHub profile</a></div>
  </article><aside class="panel aside"><h3>Demo workspace</h3>
  <p>Tuesday, 16 March 2027 · Athens</p><p>All classes and notices are fictional. Changes stay in this tab until you reload. The screenshots show the actual v4 interface with test data.</p>
  <h3>Windows</h3><p>Python, FastAPI, SQLite, React and TypeScript</p>
  <h3>Android companion</h3><p>Kotlin and Jetpack Compose</p>
  <a href="https://github.com/TODO-AMASR/uniwa-assistant-showcase">View demo on GitHub</a></aside></div>`;
}
function show(title,body,style=''){
  modal.className=style;
  modal.innerHTML=`<div class="row dialoghead"><h2 id="modal-heading">${title}</h2>${ib('close','close','Close')}</div><div class="dialogbody">${body}</div>`;
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
}
function eventDetail(id){
  const e=findEvent(id);
  if(e.kind==='Personal')show(e.title,`<p>${labelDate(e)}</p>${btn('remove:'+id,'Remove entry')}`);
  else if(e.end)show(name(e),`<p>${e.title} · ${e.room}</p><p>${labelDate(e)} – ${e.end}</p>${btn('course:'+e.course,'Open course')}`);
  else show(e.title,notice(e));
}
function addEntry(){
  show('Add a calendar entry',`<form id="new"><label>Title<input name="title" required maxlength="54" pattern=".*[^ ].*" placeholder="Project meeting" autofocus></label>
    <label>Date<input name="date" type="date" required min="2000-01-01" max="2099-12-31" value="${iso(day)}"></label>
    <label>Time in Athens<input name="time" type="time" required value="15:00"></label>
    <small>Demo only. Reloading clears your entries.</small><button class="primary">Add to calendar</button></form>`);
}
document.addEventListener('submit',ev=>{
  if(ev.target.id!=='new')return;
  ev.preventDefault();
  const data=new FormData(ev.target);
  const title=String(data.get('title')).trim();
  if(!title)return;
  day=offset(Date.parse(data.get('date')+'T00:00:00Z'));
  personal.push({day,id:'p'+(++seq),title:escapeText(title),kind:'Personal',time:data.get('time')});
  modal.close();render();
});
document.addEventListener('input',ev=>{
  const el=ev.target;
  if(el.id==='workquery'){query=el.value; $('#results').innerHTML=workRows();}
  if(el.id==='coursequery'){
    const cards=[...document.querySelectorAll('.course')];
    cards.forEach((card,i)=>card.hidden=!courses[i].slice(0,2).join(' ').toLowerCase().includes(el.value.toLowerCase().trim()));
    $('#none').hidden=cards.some(c=>!c.hidden);
  }
});
document.addEventListener('change',ev=>{
  const el=ev.target;
  if(el.id==='coursefilter')filter=el.value;
  else if(el.id==='kindfilter')kind=el.value;
  else if(el.id==='order')order=el.value;
  else return;
  $('#results').innerHTML=workRows();
});
document.addEventListener('click',ev=>{
  const node=ev.target.closest('[data-action]');
  if(!node)return;
  const [cmd,arg]=node.dataset.action.split(':'),num=Number(arg);
  const focus=node.dataset.action;
  switch(cmd){
    case 'menu':return show('UNIWA Assistant',`<nav class="phone">${navigation()}</nav>`,'drawer');
    case 'go':return go(arg);
    case 'close':return modal.close();
    case 'gallery':screen=({feed:'updates',courses:'home',system:'system'})[view]||'work';return gallery();
    case 'capture':case 'device':
      if(cmd==='device')device=arg;else screen=arg;
      if(modal.open)gallery();else render();
      break;
    case 'theme':{
      const root=document.documentElement;
      root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';render();break;
    }
    case 'day':day=num;render();break;
    case 'openDay':day=num;return go('calendar');
    case 'month':{
      const d=date(day);const next=offset(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+num,1));
      if(date(next).getUTCFullYear()<2000||date(next).getUTCFullYear()>2099)return;
      day=next;render();break;
    }
    case 'event':return eventDetail(arg);
    case 'group':group=num;render();if(modal.open)eventDetail('group');break;
    case 'add':return addEntry();
    case 'remove':personal=personal.filter(e=>e.id!==arg);modal.close();render();break;
    case 'status':status=arg;render();break;
    case 'clear':status='all';filter=kind='all';query='';render();break;
    case 'course':return courseDetail(num);
    case 'select':active=arg;render();window.scrollTo(0,0);break;
    case 'box':feedMode=arg;render();break;
    case 'done':if(done.has(arg))done.delete(arg);else done.add(arg);render();break;
    case 'answer':answer=num;render();break;
    case 'next':question=(question+1)%quiz.length;answer=-1;render();break;
  }
  (modal.open?modal:document).querySelector('[data-action="'+focus+'"]')?.focus({preventScroll:true});
});
modal.addEventListener('click',e=>{
  if(e.target!==modal)return;
  const r=modal.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
});
window.addEventListener('hashchange',onRoute);
onRoute();
