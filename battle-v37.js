/* V0.37 independent battle command selection; original simulation and resource mappings preserved. */
(function install(){
'use strict';
const hud=$('battleHud'),actions=hud.querySelector('.battle-actions'),root=$('petOrder'),stage=document.querySelector('.world-stage'),esc=escapeHtml;
const header=document.createElement('div');header.className='v37-status';header.setAttribute('aria-live','polite');hud.querySelector('.battle-top').after(header);
const controls=document.createElement('div');controls.className='v37-commands';actions.before(controls);
const picker=document.createElement('div');picker.className='v37-picker';picker.hidden=true;picker.innerHTML='<section role="dialog" aria-modal="true" aria-label="战斗技能选择"><header><b data-v37-title></b><button type="button" data-v37-close aria-label="关闭技能选择">×</button></header><div data-v37-list></div><footer>选择技能只设置指令，不消耗法力、不推进回合。</footer></section>';document.body.append(picker);
let who='',last='',lastFrame=0,previousBattle=null,opener=null;
const live=b=>!!b&&!b.win&&!b.loss&&!b.resolved;
const busy=b=>!!b&&performance.now()<(b.busyUntil||0);
const petAlive=()=>!!(state.pet&&state.petActive&&state.pet.hp>0&&state.pet.life>0);
const modeLabels={hit:'单体攻击',group:'群体攻击',cross:'十字范围',cleanse:'净化',buff:'强化友方',stun:'攻击 · 晕眩',poison:'持续伤害',heal:'治疗',guard:'防御',physical:'物理',magic:'法术',support:'辅助'};
const scopeLabels={ally:'友方',all:'敌方全体',two:'最多2目标',cross:'十字范围',adjacent:'相邻目标',single:'单体'};
const heroCost=(n,s)=>7+2*s.rank+(['group','cross','heal'].includes(V17_DEFS[n]?.mode)?3:0);
function petIssue(s){if(!s)return '未学习主动技能';if(!petAlive())return '宠物未出战或无法行动';const d=window.V30_SKILLS?.skills[s.name];if(['reviveAlly','hitBuff'].includes(d?.effect))return '当前战斗未支持此效果';return state.pet.mp<5+2*s.rank?'法力不足':'';}
function heroSkills(){const v=v17State();return state.skillLearned?Object.entries(v.skills).filter(([n])=>V17_DEFS[n]).map(([name,s])=>({name,rank:s.rank,cost:heroCost(name,s),mode:modeLabels[V17_DEFS[name].mode]||'技能',desc:V17_DEFS[name].tree+'心法 · '+v17Level(s)+'层熟练度',selected:v.selected===name,issue:state.player.mp<heroCost(name,s)?'法力不足':''})):[];}
function petSkills(){const p=state.pet;if(!p)return [];ensurePet(p);return p.skillData.map(s=>{const d=window.V30_SKILLS?.skills[s.name],active=V07_ACTIVE.includes(s.name);return {name:s.name,rank:s.rank,cost:active?5+2*s.rank:0,mode:active?`${modeLabels[d?.mode]||'主动'} · ${scopeLabels[d?.scope]||'单体'}${d?.life?' · 消耗寿命 '+d.life:''}`:'被动 · 自动生效',desc:d?.desc||V11_DESC[s.name]||V08_BOOKS[s.name]||'效果待核实',selected:p.selectedSkill===s.name,issue:active?petIssue(s):'被动技能不可主动释放',active};});}
function closePicker(){picker.hidden=true;who='';last='';if(opener?.isConnected)opener.focus({preventScroll:true});opener=null;}
function selectSkill(kind,n){const b=state.battle;if(!live(b)||busy(b)||b.auto)return false;
 const s=(kind==='hero'?heroSkills():petSkills()).find(x=>x.name===n);if(!s||s.issue)return false;
 if(kind==='hero')v17State().selected=n;else{state.pet.selectedSkill=n;b.petOrder='skill';window.V33_ORIGINAL_FX?.preload(n);}
 saveState(true);closePicker();refreshUI();return true;
}
function showPicker(kind,button){const b=state.battle;if(!live(b)||busy(b)||b.auto)return;who=kind;opener=button;picker.hidden=false;picker.querySelector('[data-v37-title]').textContent=kind==='hero'?'人物技能':'宠物技能';
 const a=kind==='hero'?heroSkills():petSkills();const mp=kind==='hero'?state.player.mp:state.pet?.mp||0;
 picker.querySelector('[data-v37-list]').innerHTML='<p class="v37-mp">当前法力 '+mp+' · '+(kind==='hero'?'选择已学会的技能':'主动技能可选，被动技能自动生效')+'</p><div class="v37-skillgrid">'+a.map(s=>{const icon=typeof v12SkillIcon==='function'?v12SkillIcon(s.name):'';return '<button type="button" data-v37-skill="'+esc(s.name)+'" aria-pressed="'+s.selected+'" '+(s.issue?'disabled':'')+'><span class="v37-skillicon">'+(icon?'<img src="'+esc(icon)+'" alt="">':esc(s.name.slice(0,2)))+'</span><span class="v37-skillcopy"><b>'+esc(s.name)+' <small>Lv.'+s.rank+'</small></b><small>'+esc(s.mode)+(s.active===false?'':' · 法力 '+s.cost)+'</small><small>'+esc(s.desc)+'</small>'+(s.issue?'<em>'+esc(s.issue)+'</em>':'')+'</span></button>';}).join('')+'</div>'+(a.length?'':'<p class="v37-mp">尚未学习技能。</p>');picker.querySelector('[data-v37-close]').focus();
}
picker.addEventListener('click',e=>{if(e.target===picker||e.target.closest('[data-v37-close]'))return closePicker();const s=e.target.closest('[data-v37-skill]');if(s&&!s.disabled)selectSkill(who,s.dataset.v37Skill);});
document.addEventListener('keydown',e=>{if(!picker.hidden&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closePicker();}},true);
function render(force=false){
 const b=state.battle;if(!b){stage.classList.remove('v37-battle');if(!picker.hidden)closePicker();previousBattle=null;last='';return;}
 stage.classList.add('v37-battle');const ended=!live(b),locked=ended||busy(b)||b.auto;
 if(previousBattle!==b){if(!picker.hidden)closePicker();previousBattle=b;last='';}
 if(locked&&!picker.hidden)closePicker();
 const h=state.player,p=state.pet,v=v17State(),hs=v.skills[v.selected],ps=p?.skillData?.find(s=>s.name===p.selectedSkill&&V07_ACTIVE.includes(s.name));
 const selected=b.enemy,foes=b.enemies||[selected],target=Number.isInteger(b.v37PetTarget)?foes[b.v37PetTarget]:null;
 const hIssue=!state.skillLearned||!hs?'未学习':h.mp<heroCost(v.selected,hs)?'法力不足':'';
 const pIssue=petIssue(ps);
 const signature=JSON.stringify([b.round,ended,locked,b.auto,h.hp,h.mp,p?.id,p?.hp,p?.mp,p?.life,state.petActive,v.selected,hs?.rank,ps?.name,ps?.rank,b.petOrder,b.v37PetTarget,foes.map(f=>[f?.name,f?.hp,f?.captured]),selected?.name,b.selected,state.inventory.find(i=>i.name==='新手药品')?.count]);
 if(!force&&signature===last)return;last=signature;
 header.textContent=ended?'战斗结算':busy(b)?'行动播放中 · 请等待本轮结束':b.auto?'自动战斗中 · 可点击停止':'选择人宠指令，再点击人物行动';
 const orders=[['attack','普攻'],['skill','技能'],['defend','防御']];
 const petButtons=orders.map(([k,n])=>'<button type="button" data-v37-order="'+k+'" aria-pressed="'+(b.petOrder===k)+'" '+(locked||!petAlive()||k==='skill'&&pIssue?'disabled':'')+'>'+n+'</button>').join('');
 const hp=(x)=>esc(String(x?.hp??0)+'/'+String(x?.maxHp??0)),mp=(x)=>esc(String(x?.mp??0)+'/'+String(x?.maxMp??0));
 const targetOptions='<option value="">跟随人物目标</option>'+foes.map((e,i)=>e&&e.hp>0&&!e.captured?'<option value="'+i+'" '+(target===e?'selected':'')+'>'+(i+1)+' · '+esc(e.name)+'</option>':'').join('');
 controls.innerHTML='<div class="v37-unit"><div class="v37-unithead"><b>人物 · '+esc(h.name)+'</b><small>气血 '+hp(h)+'　法力 '+mp(h)+'</small></div><button type="button" data-v37-pick="hero" '+(locked||!state.skillLearned?'disabled':'')+'><span>'+esc(v.selected||'未学习技能')+'</span><small>'+esc(hIssue||('Lv.'+hs.rank+' · 法力 '+heroCost(v.selected,hs)))+'　▾</small></button><div class="v37-target">攻击目标：'+esc(selected?.name||'无')+'</div></div>'+
 '<div class="v37-unit v37-pet"><div class="v37-unithead"><b>宠物 · '+esc(p?.name||'未拥有')+'</b><small>'+(p&&state.petActive?'气血 '+hp(p)+'　法力 '+mp(p):'未出战')+'</small></div><div class="v37-orders">'+petButtons+'</div><button type="button" data-v37-pick="pet" '+(locked||!petAlive()?'disabled':'')+'><span>'+esc(ps?.name||'选择主动技能')+'</span><small>'+esc(pIssue||('Lv.'+ps.rank+' · 法力 '+(5+2*ps.rank)))+'　▾</small></button>'+(b.enemies&&petAlive()?'<label class="v37-target">宠物目标<select data-v37-pet-target aria-label="宠物攻击目标" '+(locked?'disabled':'')+'>'+targetOptions+'</select></label>':'')+'</div>';
 // Keep legacy engine controls available to its internal code, but only display one coherent command area.
 for(const btn of actions.querySelectorAll('[data-action]')){
 const a=btn.dataset.action;let why=ended?'战斗已结束':busy(b)?'行动播放中':b.auto?'自动战斗中':'';
 if(a==='auto'){btn.disabled=ended||busy(b)&&!b.auto;btn.textContent=b.auto?'停止自动':'自动';continue;}
 if(!why&&a==='skill')why=hIssue;
 if(!why&&a==='item'&&!state.inventory.some(i=>i.name==='新手药品'&&i.count>0))why='无可用药品';
 if(!why&&a==='capture'&&!selected?.catchable)why='不可捕捉';
 if(!why&&a==='pet'&&!p)why='未拥有宠物';
 if(!why&&a==='escape'&&b.kind==='duel')why='教学比武不可逃跑';
 btn.disabled=!!why;btn.title=why;
 if(a==='skill')btn.textContent='释放技能';if(a==='pet')btn.textContent=state.petActive?'收回宠物':'召唤宠物';
 }
 for(const btn of hud.querySelectorAll('[data-b05-target]')){const i=+btn.dataset.b05Target,e=foes[i];btn.disabled=locked||!e||e.hp<=0||e.captured;btn.setAttribute('aria-pressed',String(i===b.selected));}
}
controls.addEventListener('click',e=>{const b=state.battle,btn=e.target.closest('button');if(!btn||btn.disabled||!live(b)||busy(b)||b.auto)return;if(btn.dataset.v37Pick)return showPicker(btn.dataset.v37Pick,btn);if(btn.dataset.v37Order){b.petOrder=btn.dataset.v37Order;render(true);}});
controls.addEventListener('change',e=>{if(!e.target.matches('[data-v37-pet-target]'))return;const b=state.battle;if(!live(b)||busy(b)||b.auto)return;const value=e.target.value,i=Number(value);b.v37PetTarget=value!==''&&b.enemies?.[i]?.hp>0?i:null;render(true);});
const oldAction=doBattleAction;doBattleAction=function(a,...rest){const r=oldAction(a,...rest);render(true);return r;};
const oldRefresh=refreshUI;refreshUI=function(...a){const r=oldRefresh(...a);render();return r;};
const oldOrders=renderPetOrders;renderPetOrders=function(...a){const r=oldOrders(...a);render();return r;};
const oldSelect=b05Select;b05Select=function(b,i){const r=oldSelect(b,i);render(true);return r;};
const oldStart=startBattle;startBattle=function(...a){const r=oldStart(...a);render(true);return r;};
const oldClose=closeBattle;closeBattle=function(...a){const r=oldClose(...a);render(true);return r;};
window.V37_BATTLE={version:'0.37',render,selectSkill,heroSkills,petSkills,isPickerOpen:()=>!picker.hidden,frame(b,animating,tr,elapsed){if(performance.now()-lastFrame>100){lastFrame=performance.now();render();if(animating){const current=tr?.events?.find(e=>elapsed>=e.at&&elapsed<e.at+e.duration);if(current)header.textContent=(current.who==='hero'?'人物':current.who==='pet'?'宠物':current.who==='dot'?'持续伤害':'敌方')+' · '+current.name+' · 播放中';}}}};
render(true);
})();
