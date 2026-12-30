// Plan coordinates are percentages from left to right and from net to end line.
// A and B alternate on the front line. M is the front middle, C the serving middle.
const team = {
 S:['С','Связующий'], O:['ДИ','Диагональный'],
 A:['Д1','Доигровщик 1'], B:['Д2','Доигровщик 2'],
 M:['ЦБ','Центральный'], C:['Ц2','Центральный 2'], L:['Л','Либеро']
};
// Rotation is tracked independently from the player's physical location in a stack.
function zonesFor(i,serve) {
 const z=['S','A','X','O','B','Y'];
 const ring=z.slice(i).concat(z.slice(0,i));
 return ring.map((p,j)=> 'XY'.includes(p) ? (j>=1&&j<=3?'M':j===0&&serve?'C':'L') : p);
}
function move(id,from,to,bend,desc,start=.07,end=.84){
 return {id,from,to,bend,desc,start,end};
}
// The buttons show the setter's rotation zone, not the ordinal of a diagram.
const setterZones=[1,6,5,4,3,2];
const opening=[[81,81],[83,13],[50,13],[18,13],[16,80],[50,81]];
// Each diagram is normalized against the sidelines, net, attack line and end line.
// The two outside hitters alternate their front/back roles across rotations.
const receiveShape=[
 {O:[6,13],M:[18,32],A:[76,63],B:[21,61],L:[48,65],S:[92,72]},
 {B:[13,61],O:[79,12],M:[89,33],L:[42,62],S:[66,30],A:[76,64]},
 {M:[8,14],B:[17,64],O:[90,18],S:[23,31],A:[48,65],L:[75,65]},
 {S:[7,12],M:[18,30],B:[26,65],A:[46,66],L:[73,66],O:[94,84]},
 {A:[13,63],S:[62,12],M:[92,28],L:[45,66],O:[59,88],B:[74,66]},
 {M:[7,18],A:[22,61],S:[79,16],O:[27,85],B:[48,64],L:[72,64]}
];
const setupNotes=[
 {S:'Справа за Д1',O:'К левой антенне',M:'Влево к линии атаки',A:'Из зоны 2 на приём справа',B:'Приём слева',L:'Приём по центру'},
 {S:'За ДИ у линии атаки',O:'Вправо вдоль сетки',M:'Справа к линии атаки',B:'Из зоны 4 на приём слева',A:'Приём справа',L:'Из зоны 5 в центр приёма'},
 {S:'За ЦБ у линии атаки',O:'Справа у сетки',M:'Слева у сетки',B:'Из зоны 3 на приём слева',A:'Приём по центру',L:'Приём справа'},
 {S:'Слева у сетки',O:'Справа за принимающими',M:'Из центра влево к линии атаки',B:'Из зоны 2 на приём слева',A:'Из зоны 5 в центр приёма',L:'Приём справа'},
 {S:'У сетки чуть правее центра',O:'Позади либеро и Д2',M:'Вправо к линии атаки',A:'Из зоны 4 на приём слева',B:'Приём справа',L:'Приём по центру'},
 {S:'Справа у сетки',O:'Позади Д1, слева от Д2',M:'Слева у сетки',A:'Из зоны 3 на приём слева',B:'Приём по центру',L:'Приём справа'}
];
function prepare(i,id,zone){
 const a=opening[zone-1], c=receiveShape[i][id];
 const via=[
  {A:[81,40],M:[34,17]},
  {S:[54,43],O:[66,10]},
  {S:[10,47],B:[40,45]},
  {B:[40,30],M:[33,23],A:[31,72],L:[61,67]},
  {M:[91,19],A:[15,39]},
  {A:[39,45]}
 ][i][id] || [(a[0]+c[0])/2,(a[1]+c[1])/2];
 return move(id,a,c,via,setupNotes[i][id],.055,.94);
}
function offensiveMove(i,id,front){
 const a=receiveShape[i][id];
 const go=(to,bend,desc,start=.12,end=.91)=>move(id,a,to,bend,desc,start,end);
 if(id==='S')return go([66,13],[[99,27],[58,21],[42,10],[40,9],[65,11],[73,10]][i],
   'К сетке между зонами 2 и 3',i===0?.15:.12,i===0?.76:.78);
 if(id==='M')return go([47,i===0?16:27],[[39,25],[69,51],[30,28],[27,54],[68,45],[29,28]][i],
   'Первый темп в зоне 3',i===1?.26:.17,.8);
 // In rotation 1 the two front hitters stay on their original wings.
 if(i===0&&id==='O')return go([7,29],[5,20],'На атаку слева в зоне 4',.24,.78);
 if(i===0&&id==='A')return go([94,30],[95,56],'На атаку справа в зоне 2',.44,.95);
 if(id==='O')return front?
   go([94,30],i===1?[92,14]:[95,21],'На атаку справа в зоне 2',.11,.77):
   go([88,64],[i===5?65:86,i===5?86:95],'На атаку из зоны 1',i===4?.13:.19,.95);
 if(id==='L')return go([16,52],[i===0?38:40,i===5?36:43],'После приёма страхует в зоне 5',i===0?.65:.44,.97);
 if(front)return go([7,29],[null,[6,49],[6,48],[9,49],[6,48],[8,43]][i],
   'На атаку слева в зоне 4',.41,.95);
 return go([50,82],[(a[0]+50)/2,85],'На атаку из зоны 6',i===5?.53:.32,i===5?.96:.82);
}
// The first rotation keeps its original wings only on opponent serve.
function defensivePosition(i,id,front,serving){
 const blockX=!serving&&i===0?{O:16,M:50,A:84}:{M:50,A:16,B:16,S:84,O:84};
 const back={S:[83,61],O:[83,61],L:[17,60],C:[17,60],A:[50,80],B:[50,80]};
 const to=front?[blockX[id],12]:back[id];
 const zone=front?(to[0]===50?3:to[0]<50?4:2):(to[0]===50?6:to[0]<50?5:1);
 return {to,zone};
}
function reception(i){
 const order=zonesFor(i,false);
 return order.map((id,j)=>{
  const front=j>0&&j<4;
  const setup=prepare(i,id,j+1);
  const attack=offensiveMove(i,id,front);
  const from=attack.to;
  const {to,zone}=defensivePosition(i,id,front,false);
  const bend=id==='S'&&!front?[73,41]:[(from[0]+to[0])/2,(from[1]+to[1])/2];
  const defend=move(id,from,to,bend,(front?'На блок в зону ':'В защиту в зону ')+zone,.17,.92);
  return {...setup,steps:[setup,attack,defend],baseZone:zone};
 });
}
function service(i){
 const z=zonesFor(i,true);
 const send=z[0];
 const front=z.slice(1,4);
 const setup=[
  {S:[72,109],A:[23,26],M:[50,35],O:[77,13],B:[27,67],L:[45,57]},
  {A:[67,109],M:[75,34],O:[47,12],B:[23,24],L:[34,52],S:[64,56]},
  {C:[26,109],O:[68,22],B:[45,35],M:[25,12],S:[64,53],A:[42,72]},
  {O:[72,109],B:[25,29],M:[47,35],S:[35,11],A:[32,72],L:[44,57]},
  {B:[60,109],M:[75,34],S:[47,12],A:[24,23],L:[29,55],O:[68,56]},
  {C:[26,109],S:[70,24],A:[48,36],M:[25,12],O:[65,54],B:[37,69]}
 ][i];
 return z.map(id=>{
  const isFront=front.includes(id),isServer=id===send;
  const {to:target,zone}=defensivePosition(i,id,isFront,true);
  const from=setup[id];
  const cross=i===3, shift=i%3===2;
  let bend=[(from[0]+target[0])/2,(from[1]+target[1])/2];
  let start=.13,end=.81;
  if(isFront&&i===0){
   start=.07;end=.77;
  }else if(isFront){
   if(id==='A'||id==='B'){bend=[from[0]-14,shift?40:27];start=.07;end=.77}
   if(id==='M'){bend=[(from[0]+50)/2,shift?8:37];start=cross?.47:.09;end=.93}
   if(id==='S'||id==='O'){bend=[(from[0]+84)/2,11];start=.04;end=.67}
  }else if(isServer){
   bend=[target[0]+(target[0]===83?-13:12),92];start=.1;end=.96;
  }else{bend[1]+=target[0]===50?9:-6}
  const desc=isServer?'После подачи в зону '+zone:isFront?'На блок в зону '+zone:'В защиту в зону '+zone;
  return {...move(id,from,target,bend,desc,start,end),baseZone:zone}
 });
}
// The starting order is the same as on reception, with the serving middle
// in place of the libero when the setter starts in 5 or 2.
function beforeServe(i,p,j){
 const from=opening[j],to=p.from;
 const via=[
  {S:[68,96],A:[50,91],L:[57,68]},
  {},
  {C:[62,116],S:[31,44]},
  {O:[68,96],B:[62,63],L:[57,68]},
  {},
  {C:[62,116],O:[28,45]}
 ][i][p.id] || [(from[0]+to[0])/2,(from[1]+to[1])/2];
 if(i===0){
  // Let the middle clear the net and the libero wait behind the crossing hitters.
  if(p.id==='M')return move(p.id,from,to,via,'В центре, из зоны 3',.04,.4);
  if(p.id==='A')return move(p.id,from,to,via,'Из зоны 2 влево, в зону 4',.055,.87);
  if(p.id==='O')return move(p.id,from,to,via,'Из зоны 4 вправо, в зону 2',.21,.94);
  if(p.id==='L')return move(p.id,from,to,via,'Задняя линия, из зоны 6',.59,.94);
 }
 const note=j===0?'Из зоны 1 на подачу':
  (j<4?'Передняя':'Задняя')+' линия, из зоны '+(j+1);
 const late=i===3&&p.id==='M';
 return move(p.id,from,to,via,note,late?.43:.055,.94);
}
function transitionAttack(p){
 const front=p.baseZone>=2&&p.baseZone<=4;
 const go=(to,bend,desc,start=.24,end=.9)=>move(p.id,p.to,to,bend,desc,start,end);
 if(p.id==='S')return go([66,13],front?[74,10]:[76,31],'На пас между зонами 2 и 3',.21,.78);
 if(p.id==='M')return go([46,29],[44,18],'На первый темп в зоне 3');
 if(front)return p.baseZone===2?
  go([94,30],[93,17],'На атаку справа в зоне 2'):
  go([7,29],[6,17],'На атаку слева в зоне 4');
 if(p.id==='O')return go([91,78],[94,69],'С задней линии из зоны 1');
 if(p.id==='L'||p.id==='C')return go([23,48],[18,51],'Подъём мяча в 5 и страховка',.48,.93);
 return go([50,83],[50,83],'На атаку из зоны 6');
}
function servingSequence(i){
 return service(i).map((p,j)=>{
  const setup=beforeServe(i,p,j);
  return {...setup,steps:[setup,p,transitionAttack(p)],baseZone:p.baseZone};
 });
}
function scheme(i,serve){
 const order=['S','O','A','B','M','L','C'];
 const roster=serve?servingSequence(i):reception(i);
 const zones=zonesFor(i,serve);
 return roster.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id)).map(p=>{
  const [code,name]=team[p.id];
  const numbered=['M','C'].includes(p.id)&&zones.includes('C');
  const num=(p.id==='M')===(i===5)?1:2;
  return {...p,steps:p.steps||[p],zone:zones.indexOf(p.id)+1,code:numbered?'Ц'+num:code,name:numbered?'Центральный '+num:name};
 });
}
const clamp=v=>Math.min(1,Math.max(0,v));
const ease=t=>t*t*(3-2*t);
function point([x,y]){
 const k=y/100;
 const depth=k*.84/(1-.16*k);
 return [450+(x-50)*(6.26+1.32*depth),92+406*depth];
}
function position(p,t){
 const w=ease(clamp((t-p.start)/(p.end-p.start)));
 const a=point(p.from),b=point(p.bend),c=point(p.to);
 const mix=(x,y)=>x.map((v,i)=>v*(1-w)+y[i]*w);
 const q=mix(b,c);
 return {xy:mix(mix(a,b),q),q,c,w};
}
