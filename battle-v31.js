/* V0.31: right-side allies, left-side enemies and event-driven reconstructed battle effects. */
(function v31Install(){
'use strict';
const HERO=[570,361],PET=[655,265],SINGLE=[245,315],tracks=new WeakMap(),meta=new Map(V29_MODELS.map(m=>[m.k,m]));
const palette={slash:['#fff0ad','#efab4b','#b35c28'],claw:['#ffe5bd','#ff9562','#b93629'],pierce:['#ffffff','#c2e8ff','#628cbd'],fire:['#fff3b1','#ff942b','#db3b24'],water:['#e8ffff','#5cc6ee','#276ebd'],wind:['#f4ffe4','#9cebc1','#499b87'],thunder:['#fffbc9','#bfc4ff','#7555d0'],earth:['#ffecb3','#c8a05a','#916034'],poison:['#e7ffad','#a4db63','#56852d'],dark:['#e8c8ff','#b87ad8','#64377a'],holy:['#fffdf0','#ffe698','#caaa52'],heal:['#f2ffdc','#9be990','#47af68'],guard:['#fffbe8','#d6e5ff','#7c9bd1'],capture:['#e8ffff','#8de7df','#4da6ab'],mana:['#eaf9ff','#88c8ff','#526cca'],hit:['#fff7dd','#ffd77e','#d18439']};
const heroFX={'伏魔刀法':'slash','六脉神剑':'pierce','君临天下':'slash','一朝归元':'guard','暗影迷踪拳':'dark','千蛛万毒手':'poison','疾影袭心':'pierce','飞花溅玉':'wind','四相诀':'thunder','恸地神咒':'earth','摄魂咒':'dark','魅惑术':'dark','慈悲咒':'holy','仙音化雨':'heal','天地极乐':'holy','圣灵附体':'guard'};
const petFX={'火魔爆':'fire','法力灼烧':'fire','火焰环绕':'fire','浴火重生':'fire','水魔爆':'water','注魔水冲':'water','风魔爆':'wind','土魔爆':'earth','雷魔爆':'thunder','龙息·乱':'thunder','灵幻龙爪':'claw','断月十字斩':'slash','吸血魔刃':'dark','法力吸取（物理）':'mana','法力吸取（法术）':'mana','利爪猛击':'claw','撕咬':'claw','毒性穿刺':'poison','野性穿刺':'pierce','野性冲撞':'hit','野蛮冲撞':'hit','冲撞':'hit','三倍速冲击':'hit','羊驼之声':'wind','喜洋羊之声':'wind','祈福':'heal','九转回魂':'heal','援护':'guard','智慧祷言':'mana','元素力量（迅捷）':'wind','元素力量（法术）':'holy','灵力冲击（离线）':'holy','撕裂':'claw','破甲':'slash','压制':'hit','素莲':'poison'};
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const finite=v=>Number.isFinite(v)?v:0;
const blend=(a,b,q)=>[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q];
const eased=x=>Math.sin(Math.PI*clamp(x));
const time=()=>performance.now();
const pos=(b,o)=>o===state.player?HERO:o===state.pet?PET:b.enemies?(B05_POS[o?.index]||B05_POS[0]):SINGLE;
function skillStyle(n,who){return (who==='hero'?heroFX[n]:petFX[n])||(who==='pet'&&window.V30_SKILLS?.skills[n]?.mode==='magic'?'holy':'slash');}
function event(who,action,name,target){return {who,action,name,target,hits:[],targets:[],caster:null,at:0,duration:620,impact:300,style:action==='attack'?'slash':action==='capture'?'capture':action==='defend'?'guard':action==='item'?'heal':skillStyle(name,who)};}
function note(ev,target,amount,type='damage'){if(!ev||!target||!(amount>0)||!Number.isFinite(amount))return;ev.hits.push({target,amount,type});if(!ev.targets.includes(target))ev.targets.push(target);}
let pending=null;
function rec(b,e,n,source){
 if(!pending||pending.b!==b||!(n>0))return;
 if(source==='dot'){pending.dot=pending.dot||event('dot','skill','持续伤害',e);pending.dot.style=e.v38DotKind==='灼烧'?'fire':e.v38DotKind==='流血'?'claw':'poison';note(pending.dot,e,n);return;}
 let ev=pending.phase==='counter'?pending.counter:pending.phase==='dot'?pending.dot:source==='pet'?pending.pet:pending.hero;
 if(ev)note(ev,e,n);
}
window.v31RecordHit=rec;
const oldHit=b05Hit;
b05Hit=function(b,e,damage,source){const n=oldHit(b,e,damage,source);rec(b,e,n,source);return n;};
const oldTick=v08Tick;
v08Tick=function(b,old,msg){if(!pending||pending.b!==b)return oldTick(b,old,msg);const p=pending,prev=p.phase;p.phase='dot';p.dot=event('dot','skill','持续伤害',null);p.dot.style='poison';try{return oldTick(b,old,msg);}finally{p.phase=prev;}};
const oldCast=v17Cast;
v17Cast=function(b,e){
 const p=pending,h=state.player,q=state.pet,hp=h.hp,qp=q?.hp;
 const sel=v17Selected(),r=oldCast(b,e);
 if(p?.b===b){p.hero.name=sel.name||'人物技能';p.hero.style=b.v38CastStyle||skillStyle(p.hero.name,'hero');p.hero.mode=sel.d?.mode;p.hero.target=e;if(h.hp>hp)note(p.hero,h,h.hp-hp,'heal');else if(h.hp<hp)note(p.hero,h,hp-h.hp,'damage');if(q&&q.hp>qp)note(p.hero,q,q.hp-qp,'heal');if(['guard','cleanse','buff'].includes(sel.d?.mode)){p.hero.style=sel.d.mode==='guard'?'guard':sel.d.mode==='cleanse'?'heal':'holy';p.hero.targets=[h,...(sel.d.mode!=='guard'&&q&&state.petActive?[q]:[])];}if(sel.name==='飞花溅玉')p.hero.style='poison';}
 return r;
};
const oldPet=petTurn;
petTurn=function(){
 const b=state.battle,p=state.pet,q=pending;
 if(!q||q.b!==b||!p)return oldPet();
 const before=p.hp,hp=state.player.hp,mp=p.mp,oldAt=b.petAt,selected=p.selectedSkill,target=b.v08PetTarget||b.enemy,previous=q.phase;
 q.phase='pet';q.pet=event('pet','attack','普通攻击',target);q.pet.caster=p;
 let result;
 try{result=oldPet();}finally{q.phase=previous;}
 if(!result?.message||/无法行动|已倒下/.test(result.message)){q.pet=null;return result;}
 const realSkill=selected&&result.message.includes('使用 '+selected);
 q.pet.action=realSkill?'skill':b.petOrder==='defend'?'defend':'attack';q.pet.name=realSkill?selected:q.pet.action==='defend'?'防御':'普通攻击';
 q.pet.style=realSkill?skillStyle(selected,'pet'):q.pet.action==='defend'?'guard':'claw';
 q.pet.mode=realSkill?window.V30_SKILLS?.skills[selected]?.mode:null;
 if(p.hp>before)note(q.pet,p,p.hp-before,'heal');if(state.player.hp>hp)note(q.pet,state.player,state.player.hp-hp,'heal');
 if(p.mp>mp)note(q.pet,p,p.mp-mp,'mana');else if(p.mp<mp)q.pet.manaCost=mp-p.mp;
 if(b.petAt===oldAt&&q.pet.action==='attack'&&!result.damage)q.pet=null;
 return result;
};
const oldEnemy=v20EnemyHit;
v20EnemyHit=function(b,heroDamage,raw=heroDamage){
 const tr=pending,p=state.pet,foe=b.v30CounterTarget||b.enemy,oldHP=p?.hp,oldEnemyHP=foe?.hp,oldPhase=tr?.phase;
 if(!tr||tr.b!==b||!foe||raw<=0)return oldEnemy(b,heroDamage,raw);
 const ev=event('enemy','attack',foe.name,state.player);ev.caster=foe;ev.style='hit';tr.phase='counter';tr.counter=ev;
 let result;try{result=oldEnemy(b,heroDamage,raw);}finally{tr.phase=oldPhase;tr.counter=null;}
 if(result.hero)note(ev,state.player,result.hero);
 if(result.pet&&p){ev.target=p;note(ev,p,result.pet);}
 if(!result.pet&&!result.hero){ev.target=state.player;ev.blocked=true;}
 if(p&&Number.isFinite(oldHP)&&p.hp>Math.max(0,oldHP-finite(result.pet)))note(ev,p,p.hp-Math.max(0,oldHP-finite(result.pet)),'heal');
 if(!b.enemies&&oldEnemyHP>foe.hp)note(ev,foe,oldEnemyHP-foe.hp);
 tr.counters.push(ev);return result;
};
const oldAction=doBattleAction;
doBattleAction=function(action,...args){
 const b=state.battle;
 if(!b||b.win||b.loss||b.resolved||!['attack','skill','defend','item','capture'].includes(action))return oldAction(action,...args);
 if(time()<(b.busyUntil||0))return;
 const h=state.player,p=state.pet,target=b.enemy,actors=[h,...(p?[p]:[]),...(b.enemies||[b.enemy])].filter(Boolean);
 const tr={b,start:time(),initial:new Map(actors.map(o=>[o,{hp:o.hp,max:o.maxHp,mp:o.mp,maxMp:o.maxMp,captured:!!o.captured}])),hero:event('hero',action,action==='attack'?'普通攻击':action==='skill'?(h.v17?.selected||'人物技能'):action==='capture'?'捕捉':action==='item'?'使用药品':'防御',target),pet:null,dot:null,counters:[],phase:'hero'};
 tr.hero.caster=h;const heroMP=h.mp;let round=b.round,actionAt=b.actionAt,wasWin=b.win,wasLoss=b.loss,wasResolved=b.resolved,previous=pending;
 pending=tr;
 let result;try{result=oldAction(action,...args);}finally{pending=previous;}
 if(state.battle!==b)return result;
 if(b.round===round&&b.actionAt===actionAt&&b.win===wasWin&&b.loss===wasLoss&&b.resolved===wasResolved&&!tr.hero.hits.length&&!tr.pet&&!tr.counters.length)return result;
 if(h.mp<heroMP)tr.hero.manaCost=heroMP-h.mp;
 if(action==='item'){const before=tr.initial.get(h)?.hp||0;const received=tr.counters.flatMap(e=>e.hits).filter(x=>x.target===h&&x.type==='damage').reduce((n,x)=>n+x.amount,0);const gain=Math.max(0,Math.min(h.maxHp-before,h.hp-before+received));note(tr.hero,h,gain,'heal');}
 if(action==='capture'&&target&&(target.captured||b.win)){tr.hero.captured=target;}
 const events=[tr.hero];if(tr.pet)events.push(tr.pet);if(tr.dot?.hits.length)events.push(tr.dot);events.push(...tr.counters);
 let at=0;for(const ev of events){ev.at=at;ev.duration=ev.who==='dot'?380:ev.who==='enemy'?480:ev.action==='skill'?690:580;ev.impact=ev.who==='dot'?100:ev.who==='enemy'?225:ev.action==='skill'?330:260;const timing=window.V33_ORIGINAL_FX?.timing(ev)||window.V32_PET_FX?.timing(ev);if(timing){ev.duration=timing[0];ev.impact=timing[1];}at+=ev.who==='enemy'?300:ev.who==='dot'?230:ev.duration-70;}
 tr.events=events;tr.end=Math.max(...events.map(e=>e.at+Math.max(e.duration,e.impact+680)),at+100);
 tr.start=time();tracks.set(b,tr);b.busyUntil=tr.start+tr.end;
 return result;
};
function visual(b,o,tr,elapsed){
 if(!tr||elapsed>=tr.end)return {hp:o.hp,max:o.maxHp,mp:o.mp,maxMp:o.maxMp,captured:!!o.captured};
 const old=tr.initial.get(o);if(!old)return {hp:o.hp,max:o.maxHp,mp:o.mp,maxMp:o.maxMp,captured:!!o.captured};
 const v={...old};
 for(const ev of tr.events){if(elapsed>=ev.at&&ev.caster===o&&ev.manaCost)v.mp=clamp(finite(v.mp)-ev.manaCost,0,finite(v.maxMp));if(elapsed<ev.at+ev.impact)continue;for(const hit of ev.hits){if(hit.target!==o)continue;if(hit.type==='mana')v.mp=clamp(finite(v.mp)+hit.amount,0,finite(v.maxMp));else v.hp=clamp(v.hp+(hit.type==='heal'?hit.amount:-hit.amount),0,v.max);}
 if(ev.captured===o)v.captured=true;
 }
 return v;
}
function ellipse(x,y,rx,ry,c,alpha=1,width=2){ctx.save();ctx.globalAlpha=clamp(alpha);ctx.strokeStyle=c;ctx.lineWidth=width;ctx.beginPath();ctx.ellipse(x,y,Math.max(1,rx),Math.max(1,ry),0,0,Math.PI*2);ctx.stroke();ctx.restore();}
function disc(x,y,r,colors,alpha=1){ctx.save();ctx.globalAlpha=clamp(alpha);const g=ctx.createRadialGradient(x,y,0,x,y,Math.max(1,r));g.addColorStop(0,colors[0]);g.addColorStop(.28,colors[1]);g.addColorStop(1,'#00000000');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore();}
function line(points,color,width,alpha=1){if(!points.length)return;ctx.save();ctx.globalAlpha=clamp(alpha);ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(...points[0]);for(const p of points.slice(1))ctx.lineTo(...p);ctx.stroke();ctx.restore();}
function motes(x,y,q,colors,n=13,r=68,up=0){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=clamp((1-q)*1.25);for(let i=0;i<n;i++){const a=i*2.399963,rr=(.15+.85*((i*17%11)/11))*r*q,xx=x+Math.cos(a)*rr,yy=y+Math.sin(a)*rr*.68-up*q;ctx.fillStyle=colors[i%3];ctx.beginPath();ctx.arc(xx,yy,Math.max(.7,(2.5+(i%3))* (1-q*.65)),0,Math.PI*2);ctx.fill();}ctx.restore();}
function glyph(x,y,r,col,a,q){ellipse(x,y,r,r*.44,col,a,2);ellipse(x,y,r*.76,r*.33,col,a*.7,1);const pts=[];for(let i=0;i<=6;i++){let k=i*Math.PI/3+q*.5;pts.push([x+Math.cos(k)*r*.85,y+Math.sin(k)*r*.37]);}line(pts,col,1.3,a*.75);}
function flashFx(style,x,y,q,from,dir=1){
 const c=palette[style]||palette.hit,fade=1-q,cy=y-46;
 ctx.save();ctx.globalCompositeOperation='lighter';
 if(style==='slash'||style==='claw'||style==='pierce'||style==='hit'){
  const count=style==='claw'?3:style==='pierce'?2:1;
  for(let i=0;i<count;i++){const d=(i-(count-1)/2)*17;ctx.globalAlpha=fade*.9;ctx.strokeStyle=c[1];ctx.lineWidth=(style==='hit'?11:8)*fade+1;ctx.beginPath();ctx.moveTo(x-52*dir,cy+32+d);ctx.quadraticCurveTo(x+13*dir,cy-38+d,x+54*dir,cy-18+d);ctx.stroke();ctx.globalAlpha=fade;ctx.strokeStyle=c[0];ctx.lineWidth=2.2;ctx.stroke();}
  if(style==='pierce')line([[x-75*dir,cy+20],[x+65*dir,cy-16]],c[0],3,fade);
  disc(x,cy,32+25*q,c,fade*.55);motes(x,cy,q,c,12,76);ellipse(x,y,20+48*q,8+14*q,c[1],fade*.65,2);
 }else if(style==='fire'){
  glyph(x,y,23+43*q,c[1],fade,q);
  for(let i=0;i<8;i++){const a=i*2.4,r=22+24*q,xx=x+Math.cos(a)*r,yy=cy+Math.sin(a)*r*.36-38*q;disc(xx,yy,18+14*(1-q),c,fade*.64);}
  motes(x,cy,q,c,20,78,42);
 }else if(style==='water'||style==='wind'){
  for(let i=0;i<3;i++){const r=20+q*65+i*12;ellipse(x,cy+i*9,r,r*.37,c[i],fade*.85,3-i*.5);}
  const arc=[];for(let i=0;i<=18;i++){const a=i/18*Math.PI*1.65+q*3;arc.push([x+Math.cos(a)*(26+q*50),cy+Math.sin(a)*(18+q*29)]);}line(arc,c[0],4,fade*.8);motes(x,cy,q,c,18,88,style==='wind'?18:0);
 }else if(style==='thunder'){
  for(let j=0;j<3;j++){const pts=[];for(let i=0;i<7;i++)pts.push([x+(j-1)*19+Math.sin(i*7+j*3)*18*(1-i/7),cy-110+i*18]);line(pts,c[2],8,fade*.5);line(pts,c[0],2.7,fade);}
  disc(x,cy,46+q*34,c,fade*.7);motes(x,cy,q,c,12,80);
 }else if(style==='earth'){
  ellipse(x,y,26+72*q,10+26*q,c[1],fade,4);
  ctx.globalAlpha=fade;for(let i=0;i<8;i++){const a=i*2.4,xx=x+Math.cos(a)*(18+q*52),yy=y+Math.sin(a)*(8+q*17)-Math.sin(q*Math.PI)*42;ctx.fillStyle=c[i%3];ctx.beginPath();ctx.moveTo(xx-7,yy+4);ctx.lineTo(xx+2,yy-14);ctx.lineTo(xx+9,yy+5);ctx.closePath();ctx.fill();}motes(x,y,q,c,10,90,25);
 }else if(style==='poison'||style==='dark'){
  for(let i=0;i<6;i++)disc(x+Math.cos(i*2.4+q)*26,cy+Math.sin(i*2.4)*14,24+q*20,c,fade*.44);
  glyph(x,y,24+36*q,c[1],fade*.75,q);motes(x,cy,q,c,15,68,25);
 }else if(style==='guard'||style==='capture'){
  for(let i=0;i<3;i++)ellipse(x,cy+i*14,25+q*35+i*6,39-i*10,c[i],fade*.8,2.4);
  glyph(x,y,32+q*20,c[1],fade,q);motes(x,cy,q,c,10,64,15);
 }else{
  glyph(x,y,22+q*45,c[1],fade,q);disc(x,cy,46+q*28,c,fade*.44);
  for(let i=0;i<4;i++){const xx=x+(i-1.5)*15,yy=cy-45*q+(i%2)*18;line([[xx-5,yy],[xx+5,yy]],c[0],2,fade);line([[xx,yy-5],[xx,yy+5]],c[0],2,fade);}
  motes(x,cy,q,c,16,63,45);
 }
 ctx.restore();
}
function castTrail(ev,b,q){
 if(ev.action!=='skill'||['heal','guard','support','cleanse','buff'].includes(ev.mode)||['guard','heal'].includes(ev.style))return;
 if(['slash','claw','hit'].includes(ev.style))return;
 const [sx,sy]=pos(b,ev.caster),[tx,ty]=pos(b,ev.target);
 if(!ev.target||ev.target===ev.caster)return;const c=palette[ev.style]||palette.holy;
 let points=[];for(let i=0;i<=6;i++){const u=clamp(q-i*.055);points.push([sx+(tx-sx)*u,sy-55+(ty-sy)*u-Math.sin(u*Math.PI)*34]);}
 ctx.save();ctx.globalCompositeOperation='lighter';line(points,c[1],9,.38*(1-q*.2));line(points,c[0],2.5,.9);disc(points[0][0],points[0][1],18,c,.8);ctx.restore();
}
function moving(o,base,b,tr,elapsed){
 let ev=tr?.events.find(e=>e.caster===o&&elapsed>=e.at&&elapsed<e.at+e.duration);
 if(!ev)return {xy:base,anim:'stand',started:undefined,ev:null};
 const q=clamp((elapsed-ev.at)/ev.duration),custom=window.V32_PET_FX?.style(ev),melee=ev.action==='attack'||(custom?window.V32_PET_FX.isMelee(ev):(ev.action==='skill'&&['slash','claw','pierce','hit'].includes(ev.style)&&ev.mode!=='magic'));
 const target=ev.target?pos(b,ev.target):base;
 const stop=[target[0]+(base[0]>target[0]?65:-65),target[1]+12];
 const f=melee?eased(q)*.92:0,xy=blend(base,stop,f);
 xy[1]-=melee?Math.sin(Math.PI*q)*13:0;
 const anim=ev.action==='attack'||melee?'attack':ev.action==='skill'||ev.action==='capture'||ev.action==='item'?'cast':'stand';
 return {xy,anim,started:tr.start+ev.at,ev};
}
function roleSprite(key,anim,side,x,y,height,started,t){
 if(!meta.has(key)&&!ORIGINAL_ROLES[key])return;
 const role=ORIGINAL_ROLES[key],frame=role?.frames[role.actions['stand'+side]?.[0]??role.actions.standRB[0]];
 const scale=meta.has(key)?height*.29/31:height/Math.max(1,frame?.h||100);
 b05Actor(key,anim+side,x,y,clamp(scale,.16,2.2),started,t);
}
function heroSprite(p,anim,x,y,t,start){
 if(meta.has(p.appearance)){roleSprite(p.appearance,anim,'LT',x,y,108,start,t);return;}
 const old=p.facing;p.facing='left';
 try{playerActor(x,y,.88,anim==='attack'?'attack':anim==='cast'?'skill':null);}finally{p.facing=old;}
}
function bar(x,y,o,v,ally,showMP=false){
 const name=String(o.name||'').slice(0,18),ratio=clamp(v.hp/Math.max(1,v.max));
 ctx.save();ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.font='bold 17px Microsoft YaHei,sans-serif';ctx.lineWidth=3;ctx.strokeStyle='#282319';ctx.strokeText(name,x,y-10);ctx.fillStyle=v.hp<=0?'#c5c0b7':ally?'#fff5cf':'#f9ded0';ctx.fillText(name,x,y-10);
 ctx.fillStyle='#241f18d9';ctx.fillRect(x-48,y,96,10);ctx.fillStyle=ally?'#5ea95d':'#ce4940';ctx.fillRect(x-46,y+2,92*ratio,6);ctx.strokeStyle='#ccb681';ctx.lineWidth=1;ctx.strokeRect(x-48,y,96,10);
 if(showMP&&v.maxMp>0){ctx.fillStyle='#211c17dd';ctx.fillRect(x-48,y+12,96,6);ctx.fillStyle='#4b9bdb';ctx.fillRect(x-46,y+13,92*clamp(v.mp/v.maxMp),4);}
 ctx.restore();
}
function floating(hit,b,q,offset=0){
 const [x,y]=pos(b,hit.target),v=hit.amount;ctx.save();ctx.globalAlpha=clamp(1-q*q);ctx.font='bold 27px Georgia, Microsoft YaHei,sans-serif';ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle='#3b241b';ctx.fillStyle=hit.type==='heal'?'#9df292':hit.type==='mana'?'#9cdbff':'#ffce69';const txt=(hit.type==='damage'?'-':'+')+Math.round(v);const yy=y-65-q*42-offset*17;if(!window.V38_ART?.digits(ctx,hit.type,txt,x,yy)){ctx.strokeText(txt,x,yy);ctx.fillText(txt,x,yy);}ctx.restore();
}
function render(){
 const b=state.battle;if(!b)return;
 const t=time(),tr=tracks.get(b),elapsed=tr?t-tr.start:Infinity,animating=!!tr&&elapsed<tr.end;
 const stage=document.querySelector('.world-stage');stage?.classList.toggle('v31-animating',animating);
 if(!window.V38_ART?.background(ctx,b)){const hd=img[currentMap().bg+'-HD'],mini=img[currentMap().bg];const bg=hd?.complete&&hd.naturalWidth?hd:mini;if(bg?.complete&&bg.naturalWidth){ctx.drawImage(bg,0,0,W,H);}else{ctx.fillStyle='#786a4e';ctx.fillRect(0,0,W,H);}}
 const hero=state.player,pet=state.pet,foes=b.enemies||[b.enemy],selected=b.enemies?b.enemies[b.selected]:b.enemy;
 const ents=[];
 function add(o,base,ally,kind){
  if(!o)return;const v=visual(b,o,tr,elapsed);if(v.captured)return;
  const motion=v.hp>0?moving(o,base,b,tr,elapsed):{xy:base,anim:'down'},[x,y]=motion.xy;
  const scale=kind==='hero'?108:kind==='pet'?94:96;
  ents.push({y,draw:()=>{ellipse(x,y+2,kind==='hero'?28:26,8,'#172014',.32,3);if(kind==='hero')heroSprite(o,motion.anim,x,y,t,motion.started);else roleSprite(kind==='pet'?petRole(o):o.role||enemyRole(b),motion.anim,ally?'LT':'RB',x,y,scale,motion.started,t);},bar:()=>bar(base[0],base[1]-(kind==='hero'?128:112),o,v,ally,ally)});
  if(!ally&&!animating&&v.hp>0&&!b.win&&!b.loss&&!b.resolved){if(o===selected){ellipse(base[0],base[1]+1,43,14,'#f8db88',.9,2.5);ellipse(base[0],base[1]+1,35,11,'#fff2b0',.6,1);}if(state.petActive&&pet?.hp>0&&Number.isInteger(b.v37PetTarget)&&o.index===b.v37PetTarget){ellipse(base[0],base[1]+1,49,18,'#92e2da',.9,2);}}
 }
 for(const foe of foes)add(foe,pos(b,foe),false,'enemy');add(hero,HERO,true,'hero');if(pet&&state.petActive)add(pet,PET,true,'pet');
 ents.sort((a,b)=>a.y-b.y).forEach(e=>e.draw());
 if(animating){
  for(const ev of tr.events){
   const local=elapsed-ev.at,impact=local-ev.impact;
   const petCustom=window.V33_ORIGINAL_FX?.draw(ctx,ev,b,local,pos)||window.V32_PET_FX?.draw(ctx,ev,b,local,pos);
   if(!petCustom&&local>=0&&local<ev.impact&&ev.action==='skill'){const origin=pos(b,ev.caster);glyph(origin[0],origin[1],24+local*.045,(palette[ev.style]||palette.holy)[1],.58*(1-local/ev.impact*.35),local/ev.impact);castTrail(ev,b,local/ev.impact);}
   if(!petCustom&&impact>=0&&impact<560){
    let targets=ev.targets.length?[...ev.targets]:[];
    if(!targets.length){const self=['defend','item'].includes(ev.action)||['support','heal','guard','cleanse','buff'].includes(ev.mode)||ev.name==='祈福';targets=[self?ev.caster:ev.target].filter(Boolean);}
    if(ev.captured&&!targets.includes(ev.captured))targets.push(ev.captured);
    for(const target of targets){const [x,y]=pos(b,target);const style=ev.hits.some(h=>h.target===target&&h.type==='heal')&&ev.who==='enemy'?'fire':ev.style;flashFx(style,x,y,impact/560,pos(b,ev.caster),ev.who==='enemy'?-1:1);}
   }
   if(impact>=0&&impact<680){const count=new Map();for(const hit of ev.hits){const i=count.get(hit.target)||0;floating(hit,b,impact/680,i);count.set(hit.target,i+1);}}
  }
  const current=[...tr.events].reverse().find(e=>elapsed>=e.at&&elapsed<e.at+e.duration);
  if(current){const txt=current.who==='hero'?'人物 · '+current.name:current.who==='pet'?'宠物 · '+current.name+(current.v34Binding?.trial?' · 试配':current.v33Original?'':' · 近似'):current.who==='dot'?'持续伤害':current.name+' · 反击';ctx.save();ctx.font='bold 18px Microsoft YaHei,sans-serif';ctx.textAlign='center';const w=Math.min(380,ctx.measureText(txt).width+44);ctx.fillStyle='#2e261ad9';ctx.fillRect(W/2-w/2,24,w,31);ctx.strokeStyle='#ba9b57';ctx.strokeRect(W/2-w/2,24,w,31);ctx.fillStyle='#ffe9b0';ctx.fillText(txt,W/2,46);ctx.restore();}
 }
 ents.forEach(e=>e.bar());
 window.V37_BATTLE?.frame(b,animating,tr,elapsed);
}
drawBattle=render;
// The original pointer listener closes over the same B05_POS array, updated in game-1.
const mapStage=document.querySelector('.world-stage');
const clearStage=()=>{if(!state.battle){mapStage?.classList.remove('v31-animating');window.V35_SOUND?.stop();}};
const oldClose=closeBattle;closeBattle=function(...a){const r=oldClose(...a);clearStage();return r;};
const oldRefresh=refreshUI;refreshUI=function(...a){const r=oldRefresh(...a);clearStage();return r;};
window.V31_BATTLE={version:'0.31',hero:HERO.slice(),pet:PET.slice(),enemy:B05_POS.map(p=>p.slice()),single:SINGLE.slice(),skillStyle,visual,tracks,render};
})();
