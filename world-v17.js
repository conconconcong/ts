
// V0.17: historical tree names and skill names; local combat and prices.
const V17_TREES={
 '英勇':[['伏魔刀法','stun'],['六脉神剑','group']],
 '坚韧':[['君临天下','hit'],['一朝归元','guard']],
 '自信':[['暗影迷踪拳','hit'],['千蛛万毒手','poison']],
 '洞察':[['疾影袭心','hit'],['飞花溅玉','poison']],
 '热诚':[['四相诀','hit'],['恸地神咒','cross']],
 '迷惑':[['摄魂咒','hit'],['魅惑术','stun']],
 '慈悲':[['慈悲咒','hit'],['沉水润心','heal'],['仙音化雨','cleanse']],
 '怜悯':[['天地极乐','hit'],['圣灵附体','buff']]
};
const V17_JOBS={'侠客':['英勇','坚韧'],'刺客':['自信','洞察'],'术士':['热诚','迷惑'],'修真':['慈悲','怜悯']};
const V17_DEFS=Object.fromEntries(Object.entries(V17_TREES).flatMap(([tree,skills])=>skills.map(([name,mode],i)=>[name,{tree,mode,i}])));
function v17State(){
 let p=state.player;if(!p.v17||typeof p.v17!=='object')p.v17={xp:0,trees:{},skills:{},selected:''};
 let v=p.v17;v.trees=v.trees||{};v.skills=v.skills||{};v.xp=Math.max(0,Number(v.xp)||0);
 if(state.skillLearned&&!Object.keys(v.skills).length){let trees=V17_JOBS[p.job]||V17_JOBS['侠客'];for(let t of trees){v.trees[t]=1;let n=V17_TREES[t][0][0];v.skills[n]={rank:1,uses:0};}v.selected=V17_TREES[trees[0]][0][0];let old=Math.max(1,Math.min(10,Number(state.skillRank)||1));v.skills[v.selected].rank=old;v.trees[trees[0]]=Math.max(v.trees[trees[0]],old*2-1);}
 if(!v.skills[v.selected])v.selected=Object.keys(v.skills).find(n=>V17_DEFS[n])||'';
 return v;
}
function v17Level(s){return Math.min(10,Math.floor((Number(s.uses)||0)/3)+1)}
function v17Price(n){return 15+10*n}
function v17Selected(){let v=v17State();return {v,name:v.selected,d:V17_DEFS[v.selected],s:v.skills[v.selected]};}
const V17_COST=skillCost;skillCost=function(){let {d,s}=v17Selected();return d&&s?7+2*s.rank+(['group','cross','heal'].includes(d.mode)?3:0):V17_COST();};
function v17Cast(b,e){
 let {v,name,d,s}=v17Selected(),p=state.player;
 if(!d||!s)return {damage:rand(24,32)+skillRank()*6,message:'初级技能'};
 let damage=0,txt=name+' '+s.rank+'级'+v17Level(s)+'层';
 const boosted=b.v38HeroBuffUntil>=b.round;
 const raw=Math.round((rand(22,29)+p.level*2+gearStats().attack+s.rank*5+(v.trees[d.tree]||0)*2+Math.floor(v17Level(s)/3)*3)*(boosted?1.15:1));
 b.v38CastStyle=null;
 if(d.mode==='heal'){let prev=p.hp;p.hp=Math.min(p.maxHp,p.hp+Math.round(raw*1.35));txt+='，恢复人物气血 '+(p.hp-prev)+'。';}
 else if(d.mode==='cleanse'){let n=0;for(const o of [p,...(state.pet&&state.petActive?[state.pet]:[])]){for(const key of ['v08Bleed','v08Armor','v16Stun','v30Slow','v38Weak']){if(o[key]>0){o[key]=0;n++;}}}txt+='，净化 '+n+' 项负面状态（当前单机仅支持已实现的状态）。';}
 else if(d.mode==='buff'){b.v38HeroBuffUntil=b.round+2;b.v38PetBuffUntil=b.round+2;txt+='，人物与参战宠物攻击提升3回合（本地近似）。';}
 else if(d.mode==='guard'){b.defending=true;txt+='，本回合加强防御。';}
 else {
  damage=state.cheats.oneHit?e.hp:Math.round(raw*(['group','cross'].includes(d.mode)?.8:1));
  if(name==='君临天下'&&!state.cheats.oneHit)damage=Math.round(damage*(.65+.55*p.hp/Math.max(1,p.maxHp)));
  if(name==='疾影袭心'&&e.v08Armor>0&&!state.cheats.oneHit)damage=Math.round(damage*1.35);
  if(name==='暗影迷踪拳'&&!state.cheats.godMode){const self=Math.min(Math.max(0,p.hp-1),Math.max(1,Math.round(damage*.08)));p.hp-=self;txt+='，自身损失 '+self+' 气血（离线近似）。';}
  if(d.mode==='stun'&&Math.random()<.35){e.v16Stun=Math.max(e.v16Stun||0,1);txt+=name==='魅惑术'?'，目标本回合受控（混乱暂以无法行动近似）':'，目标晕眩';}
  if(d.mode==='poison'){e.v08Bleed=Math.max(e.v08Bleed||0,3);e.v08BleedDamage=Math.max(2,Math.round(raw*(name==='飞花溅玉'?.23:.16)));e.v38DotKind='中毒';txt+='，附加持续毒伤';}
  if(name==='四相诀'){const types=[['fire','灼烧'],['water','冻伤'],['wind','迟缓'],['earth','岩崩']];const [style,label]=types[rand(0,3)];b.v38CastStyle=style;txt+='，'+label+'属性';if(Math.random()<.35){if(style==='fire'){e.v08Bleed=2;e.v08BleedDamage=Math.max(2,Math.round(raw*.17));e.v38DotKind='灼烧';}else if(style==='water'||style==='wind')e.v30Slow=2;else e.v16Stun=1;}}
  if(['group','cross'].includes(d.mode)&&b.enemies){let n=0;const foes=b05Alive(b).filter(f=>f!==e);const extra=d.mode==='cross'?(e.index===0?foes:foes.filter(f=>f.index===0)):foes.slice(0,s.rank<=2?1:s.rank<=4?2:3);for(let f of extra)n+=b05Hit(b,f,state.cheats.oneHit?f.hp:damage,'player');txt+='，其余目标伤害 '+n;}
 }
 s.uses=Math.min(27,(s.uses||0)+1);v.xp+=3;return {damage,message:txt+'。'};
}
function v17Learn(name){
 let v=v17State(),d=V17_DEFS[name];if(!d||!state.skillLearned||state.battle)return false;
 let existing=v.skills[name],rank=existing?existing.rank+1:1;
 if(rank>10||existing&&v17Level(existing)<8){showToast('熟练度达到8层才能学习下一级');return false;}
 if((v.trees[d.tree]||0)<rank*2-1){showToast('心法等级不足');return false;}
 if(d.i&&(!v.skills[V17_TREES[d.tree][0][0]]||v.skills[V17_TREES[d.tree][0][0]].rank<rank)){showToast('先学习同系基础技能');return false;}
 let cost=v17Price(rank);if(state.silver<cost||v.xp<rank*2){showToast('银两或技能经验不足');return false;}
 state.silver-=cost;v.xp-=rank*2;v.skills[name]={rank,uses:0};v.selected=name;saveState(true);refreshUI();return true;
}
function v17Mind(tree){let v=v17State();if(!V17_TREES[tree]||!state.skillLearned||state.battle)return false;let r=(v.trees[tree]||0)+1;if(r>19)return false;let cost=r*5;if(state.silver<cost||v.xp<r){showToast('银两或技能经验不足');return false;}state.silver-=cost;v.xp-=r;v.trees[tree]=r;saveState(true);refreshUI();return true;}
function v17Skills(){let v=v17State();let native=V17_JOBS[state.player.job]||[];showPanel('技能与心法',`<div class="v17-intro"><b>${escapeHtml(state.player.job)}</b>　技能经验 ${v.xp}　银两 ${state.silver}<br>当前战斗技能：${escapeHtml(v.selected||'未学习')}<br>${state.skillLearned?'使用技能积累熟练度，8层可学习下一等级。':'先完成郭不平的新手任务。'}</div><div class="v17-trees">${Object.entries(V17_TREES).sort(([a],[b])=>Number(native.includes(b))-Number(native.includes(a))).map(([t,list])=>`<section><header><b>${t}心法 · ${v.trees[t]||0}级${native.includes(t)?' · 本职':''}</b><button class="gold-btn" data-v17-mind="${t}" ${!state.skillLearned||state.battle?'disabled':''}>修炼</button></header>${list.map(([n,mode])=>{let sk=v.skills[n];return `<div class="v17-skill"><div><b>${n}</b><small>${({stun:'攻击 / 晕眩',hit:'单体攻击',group:'群体攻击',cross:'十字攻击',poison:'持续毒伤',heal:'恢复气血',cleanse:'净化负面状态',buff:'强化友方',guard:'加强防御'})[mode]} · ${sk?sk.rank+'级 '+v17Level(sk)+'层':'未学习'}</small>${sk?`<progress max="27" value="${sk.uses||0}"></progress>`:''}</div><button class="gold-btn" data-v17-select="${n}" ${!sk?'disabled':''}>${v.selected===n?'已选':'出战'}</button><button class="gold-btn" data-v17-learn="${n}" ${!state.skillLearned||state.battle||sk?.rank>=10?'disabled':''}>${sk?'升阶':'学习'}</button></div>`;}).join('')}</section>`).join('')}</div><p class="v4-note">2009年心法及技能名称、熟练度机制有历史资料依据。当前实现的基础技能按历史资料修正，部分技能仍缺失；技能效果、消耗、经验与心法门槛是离线模拟。</p>`,[['关闭','close']]);}
const V17_SK04=skill04;skill04=v17Skills;
const V17_REFRESH=refreshUI;refreshUI=function(){V17_REFRESH();let {name}=v17Selected();let b=document.querySelector('[data-action="skill"]');if(b)b.textContent=name||'技能';};
const V17_DIA=dialogueAction;dialogueAction=function(a){if(a==='v17-shop'){v17Shop();return;}if(a==='v17-train'){v17Skills();return;}V17_DIA(a);if(a==='finish-guo'){v17State();saveState(true);refreshUI();}};
const V17_INTERACT=interact;interact=function(n){V17_INTERACT(n);if(!n||$('modalRoot').hidden)return;let choices=$('modalBody').querySelector('.dialogue-choices');if(!choices)return;if(n.id==='guo'||n.id==='caoxue'){let b=document.createElement('button');b.className='gold-btn';b.dataset.dialogAction=n.id==='guo'?'v17-train':'v17-shop';b.textContent=n.id==='guo'?'修炼心法与技能':'购买宠物用品';choices.append(b);}};
const V17_GOODS=[['还童丹',24],['低级宠物悟性丹',15],['中级宠物悟性丹',30],['高级宠物悟性丹',60],['灵异秘卷',40],['万化秘露',35],['修为丹',18],['宠物经验书',12],['宠物技能书·压制',30],['宠物技能书·撕裂',40],['宠物技能书·破甲',40],['宠物技能书·厚皮',40]];
function v17Shop(){showPanel('宠物用品',`<div class="v17-intro">银两 ${state.silver} · 离线补给商店</div><div class="v17-trees">${V17_GOODS.map(([n,c])=>`<div class="v17-skill"><div><b>${n}</b><small>持有 ${state.inventory.find(i=>i.name===n)?.count||0}</small></div><button class="gold-btn" data-v17-buy="${n}">${c} 银两</button></div>`).join('')}</div><p class="v4-note">原版部分道具在商城出售；此处为单机可持续养成设置的银两价格与商人入口，并非原服商店复刻。</p>`,[['关闭','close']]);}
const V17_SHOP=shop04;shop04=function(){V17_SHOP();let b=document.createElement('button');b.className='gold-btn';b.dataset.v17Shop='1';b.textContent='宠物用品';$('modalActions').prepend(b);};
$('modalRoot').addEventListener('click',e=>{let el=e.target.closest('[data-v17-learn],[data-v17-select],[data-v17-mind],[data-v17-buy],[data-v17-shop]');if(!el)return;let d=el.dataset;if(d.v17Shop){v17Shop();return;}if(d.v17Buy){let cost=V17_GOODS.find(x=>x[0]===d.v17Buy)?.[1];if(!cost||state.battle||state.silver<cost){showToast('银两不足或战斗中');return;}state.silver-=cost;give04(d.v17Buy,1);saveState(true);refreshUI();v17Shop();return;}if(d.v17Select&&v17State().skills[d.v17Select]){v17State().selected=d.v17Select;saveState(true);refreshUI();}if(d.v17Learn)v17Learn(d.v17Learn);if(d.v17Mind)v17Mind(d.v17Mind);v17Skills();});
v17State();refreshUI();

const V17_QUESTINFO=questInfo;questInfo=function(){if(state.questIndex>=18)return ['阶段主线已完成','可继续在森林与已开放地图练级、捕宠和修炼技能。','liu','新月村'];return V17_QUESTINFO();};
const V17_REFRESH2=refreshUI;refreshUI=function(){V17_REFRESH2();if(state.questIndex>=18){$('questCount').textContent='本阶段主线已完成';$('questTarget').textContent='自由探索 · 可找刘大伯';}};
refreshUI();
