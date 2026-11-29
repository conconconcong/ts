/* V0.30 pet skill database and offline combat implementation. */
(function installV30(){
'use strict';
const D=V30_DATA,S=D.skills,meta=new Map(V29_MODELS.filter(x=>x.kind==='pet').map(x=>[x.k,x]));
const uniq=a=>[...new Set(a)];
const category=k=>meta.get(k)?.category||(k==='foxrabbit'?'人形':k==='catdemon'?'妖怪':k==='goldcrow'?'神兽':'野兽');
function profile(p){
 const historical=typeof p==='object'&&D.historical?.[p?.v36Identity]||((typeof p==='string'?p:p?.species)==='moonhealer'?D.historical?.['落月医者']:(typeof p==='string'?p:p?.species)==='foxrabbit'?D.historical?.['拜火教徒']:null);if(historical)return historical;
 const k=typeof p==='string'?p:p?.species||'cat',record=D.records[k];
 const native=V16_BEASTS[k]&&!(typeof p==='object'&&p?.name?.includes('飞天猫'))?V16_BEASTS[k]:null;
 if(native)return {name:native[0],source:'beastOld',status:'旧版图鉴天赋表；模型对应仍依现有识别',groups:native.slice(3),apt:native[2],category:category(k)};
 if(record)return {...record,category:category(k)};
 const c=category(k);
 return {name:V14_SPECIES[k]||k,source:null,status:'未匹配原版专属表 · 临时单机技能池',groups:(D.provisional[c]||D.provisional['野兽']).map(x=>x.split('|')),category:c};
}
function talents(p){return uniq(profile(p).groups.flat());}
function allowed(p){return uniq([...talents(p),...(D.activity[p?.species||p]||[]),...Object.keys(V08_BOOKS)]);}
function active(n){return V07_ACTIVE.includes(n);}
for(const [n,d] of Object.entries(S)){
 if(!V14_SKILLS.includes(n))V14_SKILLS.push(n);
 if(d.type!=='被动'&&!V07_ACTIVE.includes(n))V07_ACTIVE.push(n);
 if(!Object.hasOwn(V08_BOOKS,n)&&!V07_ITEMS['天赋精华·'+n])V07_ITEMS['天赋精华·'+n]=60;
 V11_DESC[n]=d.desc;
}
if(typeof V17_GOODS!=='undefined')for(const [n,c] of Object.entries(V07_ITEMS))if(!V17_GOODS.some(g=>g[0]===n))V17_GOODS.push([n,c]);
// Pool shared by capture, wash, natural perception and skill books. Activity-only skills are excluded from rolls.
v07Pool=function(p){return talents(p);};
function roll(p,random=Math.random){
 const out=[],pr=profile(p),slots=Math.max(1,Math.min(10,Number(p.slots)||5));
 const chance=[.36,.19,.07];
 for(let i=0;i<pr.groups.length;i++)for(const n of uniq(pr.groups[i]))if(!out.some(x=>x.name===n)&&random()<chance[i]*(p.mutated?1.5:1))out.push({name:n,kind:'天赋',rank:1});
 return out.slice(0,slots);
}
v07RollSkills=roll;
function template(p,limit=3){
 const a=talents(p),first=a.find(active),order=uniq([...(first?[first]:[]),...a]);
 return order.slice(0,Math.min(limit,p.slots||5)).map(name=>({name,kind:'天赋',rank:1}));
}
const oldLearn=v08Learn;
v08Learn=function(n,kind='普通'){
 const p=state.pet;
 if(kind==='天赋'&&p&&!p.skillData.some(s=>s.name===n)&&!talents(p).includes(n)&&!(D.activity[p.species]||[]).includes(n)){v07Message='该技能不属于当前宠物的已登记技能池';return;}
 return oldLearn(n,kind);
};
const oldDraft=v14DraftFor;
v14DraftFor=function(p=null,k='cat'){
 const d=oldDraft(p,k);
 if(!p){d.skillData=template(d);d.selectedSkill=d.skillData.find(s=>active(s.name))?.name||'';}
 return d;
};
const kindOf=n=>S[n]?.type||(active(n)?'主动':'被动');
const detailOf=n=>S[n]?.desc||V11_DESC[n]||V08_BOOKS[n]||'具体效果待核实';
const dataHTML=p=>{
 const pr=profile(p),key=typeof p==='string'?p:p.species,act=D.activity[key]||[];
 const esc=escapeHtml;
 const lines=pr.groups.map((g,i)=>'<div class="v30-skill-group"><b>'+['B 常见','A 罕见','S 稀有'][i]+'</b>'+g.map(n=>'<span title="'+esc(detailOf(n))+'">'+esc(n)+' <small>'+kindOf(n)+'</small></span>').join('')+'</div>').join('');
 const href=pr.source&&D.sources[pr.source];
 return '<details class="v30-profile" open><summary>天赋技能池 · '+esc(pr.name)+' ('+talents(p).length+')</summary><p>'+esc(pr.status)+'；未匹配组的稀有档与概率均为模拟。</p>'+lines+
 (act.length?'<div class="v30-skill-group"><b>历史活动天赋（不参与自然洗练）</b>'+act.map(n=>'<span title="'+esc(detailOf(n))+'">'+esc(n)+'</span>').join('')+'</div>':'')+
 (pr.apt?'<details><summary>资料中的五项资质范围（本次未改资质公式）</summary>'+V07_KEYS.map(([k,n],i)=>esc(n)+' '+pr.apt[i].join('–')).join('　')+'</details>':'')+
 (href?'<a target="_blank" rel="noopener noreferrer" href="'+href+'">技能资料来源</a>':'<small>未找到型号与原版技能表的精确对应，不能视为官方专属技能。</small>')+
 '<small>技能威力、消耗和概率是离线数值；尚未核实的速度、部分闪避、寿命上限等见技能说明。</small></details>';
};
const oldRender=v14Render;
v14Render=function(){
 oldRender();
 const d=v14Draft,root=$('modalBody').querySelector('.v14-editor');
 if(!d||!root)return;
 const select=$('v14Skill');
 if(select){const options=new Set(allowed(d));for(const o of [...select.options])if(o.value&&!options.has(o.value))o.remove();}
 const first=root.querySelector('.v14-preview');
 if(first)first.insertAdjacentHTML('afterend',dataHTML(d));
 const note=root.querySelector('.v14-note');if(note&&!d.id)note.textContent='金手指新宠默认装配3个候选技能；可改技能与等级。真实捕捉和洗练仍按概率产生，未核实型号会明确标注。';
};
document.addEventListener('change',e=>{
 if(e.target.id!=='v14Species'||!v14Draft||v14Draft.id)return;
 v14Draft.skillData=template(v14Draft);v14Draft.selectedSkill=v14Draft.skillData.find(s=>active(s.name))?.name||'';v14Render();
});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-v14="speciesSkills"],[data-v15="fill-skills"]');if(!b||!v14Draft||!$('modalCard').classList.contains('v14-card'))return;
 e.preventDefault();e.stopImmediatePropagation();if(v14Battle()){showToast('请先结束战斗');return;}v14Read();
 const max=b.dataset.v15==='fill-skills';
 if(max)v14Draft.slots=10;
 const pool=max?allowed(v14Draft):talents(v14Draft),first=pool.find(active);
 v14Draft.skillData=uniq([...(first?[first]:[]),...pool]).slice(0,v14Draft.slots).map(name=>({name,kind:Object.hasOwn(V08_BOOKS,name)?'普通':'天赋',rank:max?10:1}));
 v14Draft.selectedSkill=v14Draft.skillData.find(s=>active(s.name))?.name||'';v14Render();
},true);
const oldPanel=v07Panel;
v07Panel=function(){
 oldPanel();const p=state.pet,body=$('modalBody');
 if(p&&$('modalCard').classList.contains('v07-card')&&(v07Tab==='detail'||v07Tab==='books')){
 body.insertAdjacentHTML('beforeend',dataHTML(p));
 if(v07Tab==='detail'){
 const sel=p.skillData.find(x=>x.name===v07SelectedSkill),info=body.querySelector('.v28-skill-info');
 if(sel&&info){let d=document.createElement('small');d.textContent=kindOf(sel.name)+' · '+detailOf(sel.name);info.append(d);}
 }
 }
};
const prevBook=v08BookPanel;
v08BookPanel=function(p){return prevBook(p)+(D.activity[p.species]?.length?'<fieldset><legend>历史活动天赋 · 本地精华获取</legend>'+D.activity[p.species].map(n=>'<div class="v08-row"><div><b>'+escapeHtml(n)+'</b><small>'+escapeHtml(detailOf(n))+' · 持有 '+v07Count('天赋精华·'+n)+'</small></div>'+v07Btn('学习','essence-'+n)+'</div>').join('')+'</fieldset>':'');};
const prevShow=showPanel;
showPanel=function(t,b,a){
 const result=prevShow(t,b,a);
 if(t==='宠物模型详情'){const k=$('modalBody').querySelector('[data-v29-get]')?.dataset.v29Get;if(k)$('modalBody').insertAdjacentHTML('beforeend',dataHTML(k));}
 return result;
};
const rankEffect=(p,...effects)=>(p.skillData||[]).reduce((sum,s)=>sum+(effects.includes(S[s.name]?.effect)?Number(s.rank)||1:0),0);
const previousStats=v07PetStats;
v07PetStats=function(p,heal=false){
 previousStats(p,heal);
 const extra=(p.skillData||[]).filter(s=>!['生命祝福','天生灵性','野性赐福','天生蛮力','嗜血狂暴','自然屏障','硬甲壳','魔性毛皮','魔力鳞片'].includes(s.name));
 const count=(...e)=>extra.reduce((n,s)=>n+(e.includes(S[s.name]?.effect)?s.rank||1:0),0);
 p.maxHp=Math.round(p.maxHp*(1+Math.min(.6,.025*count('hp','hparmor','hpmp'))));
 p.maxMp=Math.round(p.maxMp*(1+Math.min(.6,.025*count('mp','hpmp'))));
 p.hp=heal?p.maxHp:Math.min(p.maxHp,p.hp);p.mp=heal?p.maxMp:Math.min(p.maxMp,p.mp);
};
// All known original active attacks use the same validated engine, with target scopes and physical/magical scaling.
const oldTurn=petTurn,legacy=new Set(['压制','撕裂','破甲']);
const bounded=(x,min,max)=>Math.max(min,Math.min(max,x));
function scopeTargets(b,target,scope,random=Math.random){
 if(!b.enemies)return [];
 const others=b05Alive(b).filter(x=>x!==target);
 if(scope==='all')return others;
 if(scope==='two')return others.slice(0,1);
 // Existing engine has fixed formation coordinates, so use Manhattan distance to form a local cross.
 const pos=typeof B05_POS!=='undefined'?B05_POS:null;
 if(!pos||!pos[target.index])return scope==='cross'?others.slice(0,2):scope==='adjacent'&&random()<.4?others.slice(0,1):[];
 const [x,y]=pos[target.index];
 const near=others.filter(o=>pos[o.index]).map(o=>({o,dist:Math.abs(pos[o.index][0]-x)+Math.abs(pos[o.index][1]-y),dx:Math.abs(pos[o.index][0]-x),dy:Math.abs(pos[o.index][1]-y)})).sort((a,b)=>a.dist-b.dist);
 if(scope==='cross')return (target.index===0?near:near.filter(z=>z.o.index===0)).slice(0,4).map(z=>z.o);
 if(scope==='adjacent'&&random()<.4)return near.slice(0,1).map(z=>z.o);
 return [];
}
function status(e,kind,damage,rank){
 if(kind==='random')kind=['burn','poison','armor','stun','slow'][rand(0,4)];
 if(['burn','poison','bleed'].includes(kind)){e.v08Bleed=3;e.v39DotRound=state.battle?.round;e.v08BleedDamage=Math.max(2,Math.round(damage*.16));e.v38DotKind={burn:'灼烧',poison:'中毒',bleed:'流血'}[kind];return e.v38DotKind;}
 if(kind==='armor'){e.v08Armor=3;return '破甲';}
 if(kind==='stun'&&Math.random()<Math.min(.5,.2+rank*.025)){e.v16Stun=1;return '晕眩';}
 if(kind==='slow'){e.v30Slow=2;return '迟缓';}
 return '';
}
petTurn=function(){
 const p=state.pet,b=state.battle;
 if(!p||!b||!state.petActive||p.hp<=0||p.life<=0||(b.auto&&b.autoPetOrder==='none'))return oldTurn();
 ensurePet(p);
 const skill=p.skillData.find(s=>s.name===p.selectedSkill&&active(s.name)),def=skill&&S[skill.name];
 if(b.v30RegenRound!==b.round){const r=rankEffect(p,'regen');if(r)p.mp=Math.min(p.maxMp,p.mp+r+2);b.v30RegenRound=b.round;}
 if(b.petOrder!=='skill'||!def||legacy.has(skill.name)){
  const r=oldTurn();
  if(r.damage>0){if(b.v38PetBuffUntil>=b.round)r.damage=Math.round(r.damage*1.15);const boost=rankEffect(p,'phys','physcrit')-(p.skillData.find(s=>s.name==='天生蛮力')?.rank||0);
   if(boost>0)r.damage=Math.round(r.damage*(1+Math.min(.4,boost*.025)));
   if(rankEffect(p,'follow')&&Math.random()<Math.min(.3,.06*rankEffect(p,'follow'))){r.damage+=Math.round((6+p.level+v16Apt(p,'spirit')/10)*.6);r.message+=' 触发元素复仇。';}
   r.message=r.message.replace(/造成 \d+ 点伤害/, '造成 '+r.damage+' 点伤害');}
  return r;
 }
 if(def.effect==='reviveAlly'||def.effect==='hitBuff')return {damage:0,message:def.effect==='reviveAlly'?'九转回魂：当前单人战斗没有可复活的倒下队友。':'月蚀：命中系统尚未恢复，暂不消耗法力。'};
 const r=bounded(Number(skill.rank)||1,1,10),cost=5+r*2;
 if(p.mp<cost){const order=b.petOrder;b.petOrder='attack';try{return oldTurn();}finally{b.petOrder=order;}}
 p.mp-=cost;p.life=Math.max(0,p.life-def.life);b.petFx='cast';b.petAt=performance.now();p.cultivation=Math.min(p.cultCap,p.cultivation+1);
 if(def.mode==='support'){
  let msg=p.name+' 使用 '+skill.name+'。';
  const h=state.player;
  if(def.effect==='heal'){let v=Math.min(p.maxHp-p.hp,Math.ceil(p.maxHp*(.14+r*.025)));p.hp+=v;msg+=' 恢复 '+v+' 气血。';}
  if(def.effect==='healHero'){let v=Math.min(h.maxHp-h.hp,Math.ceil(h.maxHp*(.12+r*.02)));h.hp+=v;msg+=' 人物恢复 '+v+' 气血（单机近似）。';}
  if(def.effect==='mana'){let v=Math.min(p.maxMp-p.mp,8+r*5);p.mp+=v;msg+=' 恢复 '+v+' 法力。';}
  if(def.effect==='guard')b.v30GuardRound=b.round;
  if(def.effect==='defenseBuff'){b.v36DefenseUntil=b.round+2;b.v36DefenseRank=r;msg+=' 友方防御提升。';}
  if(def.effect==='hpBuff'){b.v36HpShield=Math.max(b.v36HpShield||0,Math.ceil(h.maxHp*(.08+r*.02)));msg+=' 获得临时气血护盾（单机近似）。';}
  if(def.effect==='reflect'){b.v30ReflectUntil=b.round+2;b.v30ReflectRank=r;}
  if(def.effect==='dodge')b.v30DodgeUntil=b.round+3;
  if(def.effect==='magicBuff')b.v30MagicUntil=b.round+3;
  return {damage:0,message:msg};
 }
 const target=b.v08PetTarget||b.enemy;
 if(!target)return {damage:0,message:p.name+' 未找到目标。'};
 const mag=def.mode==='magic',stat=mag?'spirit':'strength',power=6+p.level+v16Apt(p,stat)/10+(p.points?.[stat]||0)+(p.neidan?.level||0)*2;
 const bonus=mag?rankEffect(p,'magic'):rankEffect(p,'phys','physcrit'),buff=mag&&b.v30MagicUntil>=b.round?.2:0;
 let damage=Math.max(1,Math.round(power*(1.3+r*.16)*(1+Math.min(.5,bonus*.025)+buff+(b.v38PetBuffUntil>=b.round?.15:0))));
 const critical=Math.random()<Math.min(.35,(p.points?.agility||0)*.005+(mag?0:rankEffect(p,'crit','physcrit')*.015));if(critical)damage=Math.round(damage*1.5);
 let msg=p.name+' 使用 '+skill.name+'，造成 '+damage+' 点伤害。'+(critical?' 暴击！':'');
 const mainStatus=status(target,def.effect,damage,r);if(mainStatus)msg+=' '+target.name+'：'+mainStatus+'。';
 if(def.effect==='drain'||def.effect==='manaBurn'){
  if(Number.isFinite(target.mp)){let v=Math.min(target.mp,4+r*3);target.mp-=v;if(def.effect==='drain')p.mp=Math.min(p.maxMp,p.mp+v);msg+=' 削减法力 '+v+'。';}
  else msg+=' 当前敌人无独立法力属性，吸取/灼烧法力暂不结算。';
 }
 if(def.effect==='leech'){let v=Math.min(p.maxHp-p.hp,Math.round(damage*.3));p.hp+=v;msg+=' 吸血 '+v+'。';}
 let extra=0;
 for(const foe of scopeTargets(b,target,def.scope)){const v=Math.round(damage*(def.scope==='all'?1:.65));status(foe,def.effect,v,r);extra+=b05Hit(b,foe,v,'pet');}
 if(extra)msg+=' 其他目标共 '+extra+' 点伤害。';
 return {damage,message:msg};
};
const enemyHit=v20EnemyHit;
v20EnemyHit=function(b,heroDamage,raw=heroDamage){
 if(b.v36DefenseUntil>=b.round){const f=Math.max(.6,1-(b.v36DefenseRank||1)*.025-.08);heroDamage=Math.max(1,Math.round(heroDamage*f));raw=Math.max(1,Math.round(raw*f));}
 if(b.v36HpShield>0&&!state.cheats.godMode){const used=Math.min(b.v36HpShield,heroDamage);b.v36HpShield-=used;heroDamage-=used;}
 const p=state.pet;
 if(!p||!state.petActive||p.hp<=0||state.cheats.godMode||!Number.isFinite(raw)||raw<=0)return enemyHit(b,heroDamage,raw);
 const guard=b.v30GuardRound===b.round;
 let res;
 if(guard){const v=Math.min(p.hp,Math.max(1,Math.round(raw*.35)));p.hp-=v;res={hero:0,pet:v,message:'，'+p.name+' 援护承伤 '+v+'。'};}
 else res=enemyHit(b,heroDamage,raw);
 if(res.pet>0){
 const magic=(b.v30CounterTarget||b.enemy)?.attackType==='magic';const armor=Math.floor(rankEffect(p,...(magic?['magicArmor']:['armor','hparmor']))*1.5),dodge=rankEffect(p,'dodge')*.025+(b.v30DodgeUntil>=b.round?.15:0);
 let final=Math.max(1,res.pet-armor);
 if(Math.random()<Math.min(.35,dodge))final=0;
 const absorb=Math.min(p.mp,Math.floor(final*Math.min(.5,rankEffect(p,'manaShield')*.04)));
 p.mp-=absorb;final-=absorb;
 if(final<res.pet){p.hp=Math.min(p.maxHp,p.hp+res.pet-final);res.pet=final;res.message='，'+p.name+' 实际受到 '+final+' 点伤害'+(absorb?'（法力抵消 '+absorb+'）':'')+'。';}
 b.v20PetHit=res.pet;b.v20PetHitAt=performance.now()+150;
 if(p.hp===0&&rankEffect(p,'revive')&&!b.v30Revived?.[p.id]){b.v30Revived=b.v30Revived||{};b.v30Revived[p.id]=true;p.hp=Math.max(1,Math.round(p.maxHp*.3));res.message+=' '+p.name+' 浴火重生！';}
 }
 if(res.hero>0&&b.v30ReflectUntil>=b.round){const target=b.v30CounterTarget||b.enemy;if(target?.hp>0){const v=Math.max(1,Math.round(res.hero*(.15+.02*(b.v30ReflectRank||1))));if(b.enemies)b05Hit(b,target,v,'pet');else target.hp=Math.max(0,target.hp-v);res.message+=' 火焰环绕反伤 '+v+'。';}}
 return res;
};
window.V30_SKILLS={version:'0.30',profile,allowed,talents,roll,template,skills:S,scopeTargets,status};
})();
