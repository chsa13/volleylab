const $=id=>document.getElementById(id);
const icons={
 moon:'<path d="M20.9 13A9 9 0 0 1 11 3a9 9 0 1 0 9.9 10Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 question:'<circle cx="12" cy="12" r="9.5"/><path d="M9.3 9a2.78 2.78 0 1 1 4.1 2.4c-1.1.6-1.4 1.1-1.4 2.1M12 16.7v.1"/>',
 receive:'<path d="M3 16v2.5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V16 M12 3v12m-5-5 5 5 5-5"/>',
 serve:'<path d="M3 16v2.5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V16 M12 15V3m-5 5 5-5 5 5"/>',
 play:'<path d="M7 5.2Q7 3.1 9 4.3L20 11q1.6 1 0 2L9 19.7q-2 1.2-2-.9Z" fill="currentColor" stroke-width="1"/>',
 pause:'<path d="M8.5 5v14m7-14v14" stroke-width="4"/>',
 reset:'<path d="M3.3 4.5v5h5m-5 0A8.55 8.55 0 1 1 4 16"/>',
 loop:'<path d="M17 2.8 20.5 6 17 9.3M3.5 11V9.5A3.5 3.5 0 0 1 7 6h13M7 21.2 3.5 18 7 14.7m13.5-1.7v1.5A3.5 3.5 0 0 1 17 18H4"/>',
 expand:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',
 shrink:'<path d="M9 4v5H4m11-5v5h5M4 15h5v5m6 0v-5h5"/>',
 chevron:'<path d="m6 9 6 6 6-6"/>',
 close:'<path d="m5 5 14 14m0-14L5 19"/>'
};
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+icons[k]+'</svg>'}
document.querySelectorAll('i[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon));
const attr=(id,k,v)=>$(id).setAttribute(k,v);
const label=(id,txt)=>{attr(id,'aria-label',txt);$(id).title=txt};
label('help','Как пользоваться');
function stadium(){
 // Add headroom for the raised net without changing court coordinates.
 $('court').setAttribute('viewBox','0 -74 900 666');
 const y=point([0,100/3])[1],x=point([0,100/3])[0];
 const post=(x,dir)=>`<g transform="translate(${x} 0) scale(${dir} 1)">
 <ellipse cx="-5" cy="92" rx="20" ry="6" fill="#003889" opacity=".58" filter="url(#soft)"/>
 <path d="M0 -32V92" stroke="#aabed9" stroke-width="9"/>
 <path d="M1 -32V92" stroke="#f0f7ff" stroke-width="3"/>
 <rect x="-10" y="-10" width="20" height="107" rx="5" fill="url(#pad)"/>
 <ellipse cy="-9" rx="10" ry="3" fill="#4279d4"/>
 <ellipse cy="-32" rx="4.5" ry="1.7" fill="#eff7ff"/>
 <path d="M35 -62V24" stroke="white" stroke-width="5"/>
 <path d="M35 -62V24" stroke="#eb353d" stroke-width="5" stroke-dasharray="8 8"/>
 </g>`;
 $('court').innerHTML=`
 <defs>
 <linearGradient id="ocean" x1="0" x2="0.35" y2="1"><stop stop-color="#0e69cf"/><stop offset="1" stop-color="#2089ef"/></linearGradient>
 <linearGradient id="rubber" x1=".2" y1="0" x2=".7" y2="1"><stop stop-color="#f89758"/><stop offset=".48" stop-color="#ffa666"/><stop offset="1" stop-color="#ff9654"/></linearGradient>
 <linearGradient id="netShade" x2="0" y2="1"><stop stop-color="#1b223f" stop-opacity=".21"/><stop offset="1" stop-color="#1b223f" stop-opacity="0"/></linearGradient>
 <linearGradient id="pad"><stop stop-color="#123780"/><stop offset=".25" stop-color="#2960bd"/><stop offset=".72" stop-color="#103685"/><stop offset="1" stop-color="#042262"/></linearGradient>
 <pattern width="8" height="6" id="mesh" patternUnits="userSpaceOnUse"><path d="M0 6V0H8" fill="none" stroke="#132641" stroke-width="1.5"/></pattern>
 <pattern id="grain" patternUnits="userSpaceOnUse" width="220" height="220"><rect width="220" height="220" filter="url(#noise)"/></pattern>
 <filter id="noise"><feTurbulence type="fractalNoise" baseFrequency=".54" numOctaves="3" stitchTiles="stitch"/></filter>
 <filter id="soft" x="-60%" y="-70%" width="220%" height="250%"><feGaussianBlur stdDeviation="3"/></filter>
 <filter id="lift" x="-50%" y="-50%" width="200%" height="225%"><feDropShadow dx="0" dy="5" stdDeviation="4.5" flood-color="#50210f" flood-opacity=".31"/></filter>
 <filter id="lineShadow" x="-60%" y="-60%" width="220%" height="220%"><feDropShadow dx="0" dy="1.4" stdDeviation="1.4" flood-color="#ad4e14" flood-opacity=".45"/></filter>
 <linearGradient id="gloss" x2=".22" y2=".98"><stop stop-color="#fff" stop-opacity=".15"/><stop offset=".62" stop-color="#fff" stop-opacity=".01"/><stop offset="1" stop-color="#000" stop-opacity=".05"/></linearGradient>
 <radialGradient id="ballLight" cx=".28" cy=".2" r=".83"><stop stop-color="white" stop-opacity=".7"/><stop offset=".5" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#172749" stop-opacity=".25"/></radialGradient>
 <clipPath id="ballClip"><circle r="16"/></clipPath>
 </defs>
 <g id="surface">
 <rect x="-500" y="-400" width="1900" height="1450" fill="url(#ocean)"/>
 <path d="M137 92 71 498H829L763 92Z" fill="url(#rubber)"/>
 <path d="M137 92 170 -112H730L763 92Z" fill="#fa9859"/>
 <rect x="-150" y="-100" width="1200" height="800" fill="url(#grain)" opacity=".18" style="mix-blend-mode:soft-light"/>
 <g fill="none" stroke="#fff" stroke-width="4.8">
 <path d="M170 -112 71 498H829L730 -112 M137 92H763 M${x} ${y}H${900-x}"/>
 <path d="M${x-10} ${y}h-59 M${910-x} ${y}h59" stroke-dasharray="11 11"/>
 <path d="M68 512l-2 12m766-12 2 12"/>
 </g>
 <path d="M137 92H763l6 37H131Z" fill="url(#netShade)"/>
 <path d="M103 91H797" stroke="#133472" stroke-width="6" opacity=".35" filter="url(#soft)"/>
 <g id="net">
 <path d="M102 -24H798 M102 24H798" stroke="#f4f6fb" stroke-width="2"/>
 <path d="M119 -24H781V24H119Z" fill="#173451" opacity=".12"/>
 <path d="M119 -24H781V24H119Z" fill="url(#mesh)"/>
 <path d="M119 -24V24H781V-24" fill="none" stroke="#f7fbff" stroke-width="4"/>
 <path d="M117 -21H783" stroke="#152c51" opacity=".23" stroke-width="4"/>
 <path d="M117 -24H783" stroke="#fff" stroke-width="7"/>
 ${post(102,1)}${post(798,-1)}
 </g>
 </g>
 <g id="zoneNums" font-size="32" fill="#fff" opacity=".54" text-anchor="middle" font-weight="700">${[4,3,2,5,6,1].map((n,i)=>{const [x,y]=point([i%3*33.33+16.67,i<3?28:94]);return `<text x="${x}" y="${y+9}">${n}</text>`}).join('')}</g>
 <g id="arcs" pointer-events="none"></g>
 <g id="pins"></g>
 <g id="ball" pointer-events="none">
 <g clip-path="url(#ballClip)"><circle r="16" fill="#fff"/>
 ${[0,120,240].map((a,i)=>`<g transform="rotate(${a})"><path d="M0 0Q-5-12-13-12L0-18Q8-13 8-2Z" fill="${i===1?'#245bcc':'#ffcf17'}" stroke="#123b86" stroke-width="1"/><path d="M6-2Q4-11-6-17" stroke="#123b86" fill="none"/></g>`).join('')}
 <circle r="16" fill="url(#ballLight)"/></g>
 <circle r="16" fill="none" stroke="#fff" stroke-width="1.5"/></g>`;
}
stadium();
let serve=false,number=0,focusId=null,players=[],playing=false,progress=0,rate=1,repeat=false,prev=0,frame=0;
const mobile=matchMedia('(max-width:660px)');
const tokenRadius=()=>mobile.matches?36:31;
const darkBlue='#142344';
const receptionStages=[['По зонам',0],['Приём',3000],['Атака',9000],['Защита',12000]];
const serviceStages=[['Подача',0],['Защита',6000]];
let marks=[],duration=0,shownStage=-1,shownNote=-1;
const clock=ms=>'0:'+String(Math.floor(ms/1000)).padStart(2,'0');
// Umami counts the page view itself. Only send explicit actions, never animation frames.
async function recordAction(event, details={}){
 try {
  await window.umami?.track(event,{
   mode:serve?'Подача':'Приём',
   zone:setterZones[number],
   stage:marks[shownStage]?.[0] || marks[0][0],
   player:players.find(p=>p.id===focusId)?.name || 'Вся команда',
   ...details
  });
 } catch { /* Analytics must not interrupt playback. */ }
}
let fullRun=false;
function togglePlayback(){
 if(playing){
  setPlay(false);
  recordAction('Пауза',{seconds:Math.floor(progress/1000)});
  return;
 }
 const start=progress===0||progress===duration;
 setPlay(true);
 if(start){fullRun=true;draw()}
 recordAction(start?'Запуск анимации':'Продолжение',{speed:rate});
}
function setupStages(){
 marks=serve?serviceStages:receptionStages;
 duration=marks.at(-1)[1];
 $('progress').max=duration;
 $('total').textContent=' / '+clock(duration);
 shownStage=shownNote=-1;
 $('stages').replaceChildren();
 for(const [name,time] of marks){
  const button=document.createElement('button');
  button.textContent=name;
  button.title=name+' · '+clock(time);
  button.onclick=()=>{setPlay(false);jump(time);recordAction('Выбор этапа')};
  $('stages').append(button);
 }
}
function updateLabels(index,leg){
 if(index!==shownStage){
  shownStage=index;
  [...$('stages').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===index));
 }
 if(leg!==shownNote){
  shownNote=leg;
  players.forEach((p,j)=>{
   const desc=p.steps[leg]?.desc || (p.baseZone>=2&&p.baseZone<=4?'Блок в зоне ':'Защита в зоне ')+p.baseZone;
   $('roles').children[j].querySelector('small').textContent=desc;
  });
 }
}
// Prefer center-aligned zone numbers, keeping the opening positions and paths clear.
function labelZones(){
 const samples = players.flatMap(p=>[point(p.from),...p.steps.map(step=>point(step.to))]);
 const routes = players.flatMap(p=>Array.from({length:12},(_,j)=>position(p.steps[0],j/11).xy));
 [...$('zoneNums').children].forEach((el,i)=>{
  const center=(i%3+.5)*100/3;
  const row=i<3?28:94;
  let min=Infinity, best;
  for(const offY of [0,-5,-11,-16]){
   for(let dx=-10;dx<=10;dx++){
    const [x,y]=point([center+dx,row+offY]);
    const d=Math.min(...samples.map(([a,b])=>Math.hypot(a-x,b-y)));
    const route=Math.min(...routes.map(([a,b])=>Math.hypot(a-x,b-y)));
    const cost=Math.max(0,tokenRadius()+19-d)*6+Math.max(0,24-route)*1.5+Math.abs(dx)+Math.abs(offY)*1.1;
    if(cost<min){min=cost;best=[x,y]}
   }
  }
  el.setAttribute('x',best[0]);el.setAttribute('y',best[1]+9);
 });
}
function render(){
 players=scheme(number,serve);
 setupStages();
 labelZones();
 if(!players.some(p=>p.id===focusId))focusId=null;
 attr('serve','aria-pressed',serve);attr('receive','aria-pressed',!serve);
 [...$('numbers').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===number));
 const r=tokenRadius();
 $('roles').innerHTML=players.map(p=>`<button class="person" data-who="${p.id}" title="Выделить игрока"><span class="badge ${p.id}">${p.code}</span><span><strong>${p.name}<span class="origin"> · Из ${p.zone}</span></strong><small>${p.desc}</small></span></button>`).join('');
 $('pins').innerHTML=players.map(p=>{
 const color=p.id==='S'?'#ffdf31':p.id==='L'?'#fff':darkBlue;
 return `<g class="pin" data-who="${p.id}" role="button" aria-label="${p.name}, зона ${p.zone}" tabindex="0">
 <g class="disc"><circle r="${r}" fill="${color}" stroke="#fff" stroke-width="3.3" class="rim" filter="url(#lift)"/>
 <circle r="${r-1.5}" fill="url(#gloss)"/></g>
 <text font-size="${r*(p.code.length===1?.9:.73)}" fill="${color===darkBlue?'white':darkBlue}" text-anchor="middle" font-weight="700" letter-spacing="-.8" y="${r*(p.code.length===1?.32:.256)}">${p.code}</text>
 <circle r="${r+5}" fill="transparent"/></g>`;
 }).join('');
 $('arcs').innerHTML=players.map(()=>'<g fill="white" filter="url(#lineShadow)"><path fill="none" stroke="white" stroke-width="4.6" stroke-dasharray="10 10" stroke-linecap="round"/><path d="M0 0L-21 -10Q-23 -10 -22 -7L-18 0L-22 7Q-23 10 -21 10Z"/></g>').join('');
 players.forEach((p,i)=>{p.pin=$('pins').children[i];p.arc=$('arcs').children[i]});
 document.querySelectorAll('[data-who]').forEach(el=>{
  const click=()=>{
   focusId=el.dataset.who===focusId?null:el.dataset.who;
   highlight();
   recordAction(focusId?'Выбор игрока':'Сброс выделения',{source:el.closest('#court')?'Площадка':'Список'});
  };
  el.onclick=click;
  if(el.tagName==='g')el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();e.stopPropagation();click()}};
 });
 highlight();
}
function highlight(){
 $('all').hidden=!focusId;
 document.querySelectorAll('[data-who]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.who===focusId));
 players.forEach(p=>{
 const visible=!focusId||focusId===p.id;
 p.pin.style.opacity=visible?'1':'.32';p.arc.style.visibility=visible?'visible':'hidden';
 });
 draw();
}
function draw(){
 const index=marks.findLastIndex(([,time])=>progress>=time);
 const leg=Math.min(index,marks.length-2);
 const t=(progress-marks[leg][1])/(marks[leg+1][1]-marks[leg][1]);
 const waiting=leg>0&&t<.1;
 updateLabels(t>=.1&&leg>0?leg+1:index,index===marks.length-1?index:waiting?leg-1:leg);
 $('arcs').style.opacity=leg===0?1:clamp((t-.1)*20);
 const r=tokenRadius();
 players.forEach(p=>{
 const {xy:[x,y],q:[qx,qy],c:[cx,cy]}=position(p.steps[leg],t);
 p.pin.setAttribute('transform',`translate(${x} ${y})`);
 const distance=Math.hypot(cx-x,cy-y);
 p.arc.style.opacity=clamp((distance-r-6)/19);
 if(distance>r+6){
  const angle=Math.atan2(cy-qy,cx-qx);
  p.arc.firstChild.setAttribute('d',`M${x} ${y}Q${qx} ${qy} ${cx-12*Math.cos(angle)} ${cy-12*Math.sin(angle)}`);
  p.arc.lastChild.setAttribute('transform',`translate(${cx} ${cy}) rotate(${angle*180/Math.PI})`);
 }
 });
 const ball=$('ball');
 const actor=players.find(p=>serve?p.zone===1:p.id==='L');
 const [ax,ay]=point(serve?actor.from:actor.steps[0].to);
 const [bx,by]=point(serve?players[0].to:players[0].steps[1].to);
 const a=serve?clamp((t-.05)/.48):clamp((t-.11)/.31);
 const b=serve?0:clamp((t-.42)/.46);
 const sx=serve?ax+(ax>450?-1:1)*(r+14):ax-95;
 const sy=serve?ay-12:-105;
 const tx=serve?450:ax,ty=serve?-105:ay-r-14;
 const x=sx+(tx-sx)*a+(bx-tx+15)*b;
 const y=sy+(ty-sy)*a+(by-ty+r+11)*b-10*Math.sin(Math.PI*b);
 ball.setAttribute('transform',`translate(${x} ${y}) rotate(${t*420}) scale(${1+.22*Math.sin(Math.PI*(a+b))})`);
 ball.style.opacity=serve?clamp((.53-t)*13):leg===1?clamp((t-.11)*20)*clamp((.98-t)*16):0;
 $('progress').value=progress;$('progress').style.setProperty('--p',progress/duration*100+'%');
 $('seconds').textContent=clock(progress);
}
function tick(now){
 const elapsed=Math.max(0,now-prev);
 prev=now;progress=Math.min(duration,progress+elapsed*rate);
 draw();
 if(progress===duration){
  // Count one complete, unskipped viewing per start, even with looping enabled.
  if(fullRun){fullRun=false;recordAction('Полный просмотр',{speed:rate})}
  if(!repeat){setPlay(false);return}
  progress=0;
 }
 frame=requestAnimationFrame(tick);
}
function setPlay(state){
 cancelAnimationFrame(frame);playing=state;
 if(playing){
  if(progress===duration)progress=0;
  prev=performance.now();frame=requestAnimationFrame(tick);
 }
 $('play').innerHTML=icon(playing?'pause':'play');
 label('play',playing?'Пауза':'Воспроизвести');
}
function jump(ms){fullRun=false;progress=Math.max(0,Math.min(ms,duration));prev=performance.now();draw()}
function loadPlan(i,s){
 const modeChanged=s!==serve;
 const zoneChanged=i!==number;
 const sameStage=!playing&&s===serve&&marks.some(([,time])=>progress===time);
 number=i;serve=s;
 if(!sameStage)progress=0;
 prev=performance.now();render();
 if(modeChanged||zoneChanged)recordAction(modeChanged?'Выбор режима':'Выбор расстановки');
 if(playing){fullRun=true;recordAction('Запуск анимации',{speed:rate})}
}
for(let i=0;i<6;i++){
 const btn=document.createElement('button');btn.textContent=setterZones[i];
 btn.title='Выход из зоны '+setterZones[i];
 btn.onclick=()=>loadPlan(i,serve);
 $('numbers').append(btn);
}
$('serve').onclick=()=>loadPlan(number,true);
$('receive').onclick=()=>loadPlan(number,false);
$('all').onclick=()=>{
 if(!focusId)return;
 focusId=null;highlight();recordAction('Сброс выделения');
};
$('field').onclick=e=>{if(!e.target.closest('.pin'))$('all').click()};
$('play').onclick=togglePlayback;
$('reset').onclick=()=>{setPlay(false);jump(0);recordAction('В начало')};
$('loop').onclick=()=>{repeat=!repeat;attr('loop','aria-pressed',repeat);recordAction('Автоповтор',{enabled:repeat})};
$('progress').oninput=e=>jump(+e.target.value);
$('progress').onchange=e=>recordAction('Перемотка',{seconds:Math.round(e.target.value/1000)});
let dragging=false;
$('progress').onpointerdown=e=>{dragging=playing;setPlay(false)};
for(const event of ['pointerup','pointercancel'])window.addEventListener(event,()=>{if(dragging){dragging=false;setPlay(true)}});
function showRates(open){$('rates').hidden=!open;attr('speed','aria-expanded',open)}
$('speed').onclick=()=>showRates($('rates').hidden);
for(const value of [.25,.5,.75,1,1.5,2]){
 const btn=document.createElement('button');
 btn.textContent=String(value).replace('.',',')+'×';btn.setAttribute('aria-pressed',value===rate);
 btn.onclick=()=>{
  rate=value;recordAction('Скорость',{speed:rate});$('speed').firstChild.textContent=btn.textContent;
  [...$('rates').children].forEach(b=>b.setAttribute('aria-pressed',b===btn));
  showRates(false);$('speed').focus();
 };
 $('rates').append(btn);
}
document.addEventListener('click',e=>{if(!e.target.closest('.speedbox'))showRates(false)});
for(const [id,target] of [['paths','arcs'],['zones','zoneNums']]){
 $(id).onclick=()=>{const show=$(id).getAttribute('aria-checked')==='false';attr(id,'aria-checked',show);$(target).style.display=show?'':'none';recordAction(id==='paths'?'Траектории':'Номера зон',{enabled:show})};
}
$('help').onclick=()=>{setPlay(false);$('guide').showModal();recordAction('Открытие справки')};
$('guide').querySelector('a').onclick=()=>recordAction('Правила FIVB');
$('close').onclick=()=>$('guide').close();
$('guide').onclick=e=>{const rect=$('guide').getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)$('guide').close()};
function theme(on){
 document.documentElement.classList.toggle('dark',on);
 $('theme').innerHTML=icon(on?'sun':'moon');
 label('theme',on?'Светлая тема':'Тёмная тема');
 try{localStorage.setItem('volley-layout',on?'dark':'light')}catch{}
}
try{theme(localStorage.getItem('volley-layout')==='dark')}catch{}
$('theme').onclick=()=>{
 const dark=!document.documentElement.classList.contains('dark');
 theme(dark);recordAction('Смена темы',{theme:dark?'Тёмная':'Светлая'});
};
const viewer=$('viewer');
let wasExpanded=false;
function expanded(){
 const big=viewer.classList.contains('expanded')||!!document.fullscreenElement;
 if(big!==wasExpanded){wasExpanded=big;recordAction('Полный экран',{enabled:big})}
 $('full').innerHTML=icon(big?'shrink':'expand');label('full',big?'Свернуть':'На весь экран');
 document.body.style.overflow=big?'hidden':'';
}
$('full').onclick=async()=>{
 if(document.fullscreenElement)await document.exitFullscreen();
 else if(viewer.classList.contains('expanded'))viewer.classList.remove('expanded');
 else try{await viewer.requestFullscreen()}catch{viewer.classList.add('expanded')}
 expanded();
};
document.addEventListener('fullscreenchange',expanded);
document.addEventListener('keydown',e=>{
 if($('guide').open||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='Escape'){showRates(false);viewer.classList.remove('expanded');expanded();return}
 if(e.key===' '&&!e.target.closest('button:not(#play)')){e.preventDefault();togglePlayback()}
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();jump(progress+(e.key==='ArrowRight'?500:-500));if(!e.repeat)recordAction('Перемотка',{source:'Клавиатура'})}
 if(/^[1-6]$/.test(e.key))loadPlan(setterZones.indexOf(+e.key),serve);
});
mobile.addEventListener('change',render);
document.addEventListener('visibilitychange',()=>{if(document.hidden)setPlay(false)});
render();
