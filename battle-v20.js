/* Battle command selectors and readable turn history, preserving V0.19 art. */
(()=>{
 const log=$('battleLog'),hud=$('battleHud'),root=$('petOrder');
 const actions=hud.querySelector('.battle-actions');
 const controls=document.createElement('div');controls.className='v20-combat-select';controls.hidden=true;
 controls.innerHTML='<label>人物技能<select id="v20HeroSkill" aria-label="人物技能"></select></label>';
 actions.before(controls);
 const history=document.createElement('details');history.className='v20-history';history.innerHTML='<summary>战斗记录</summary><div role="log" aria-label="战斗记录"></div>';hud.append(history);
 function record(t){const b=state.battle;if(!b||!t)return;b.v20History=Array.isArray(b.v20History)?b.v20History:[];if(b.v20History.at(-1)?.text===t)return;b.v20History.push({round:b.round,text:String(t)});if(b.v20History.length>24)b.v20History.shift();}
 function renderHistory(){let list=history.querySelector('[role=log]');let b=state.battle;list.replaceChildren();if(!b)return;for(let row of (b.v20History||[]).slice(-24)){let line=document.createElement('p');line.textContent=`${row.round}回合 · ${row.text}`;list.append(line);}list.scrollTop=list.scrollHeight;}
 const prevLog=battleLog;battleLog=function(t){prevLog(t);record(t);if(history.open)renderHistory();};
 const prevStart=startBattle;startBattle=function(...args){prevStart(...args);if(state.battle){history.open=false;record(state.battle.log);update();}};
 const prevOrders=renderPetOrders;renderPetOrders=function(){prevOrders();root.querySelector('#v08BattleSkill')?.remove();let b=state.battle,p=state.pet;if(!b||!p||!state.petActive)return;ensurePet(p);let label=document.createElement('label');label.className='v20-pet-select';label.textContent='宠物技能';let sel=document.createElement('select');sel.id='v20PetSkill';sel.setAttribute('aria-label','宠物技能');const list=p.skillData.filter(s=>V07_ACTIVE.includes(s.name));for(let s of list)sel.add(new Option(`${s.name} ${s.rank}级`,s.name));if(!list.length)sel.add(new Option('未学习',''));sel.value=p.selectedSkill||'';sel.disabled=!list.length||!!b.auto||p.hp<=0||b.win||b.resolved||b.loss;label.append(sel);root.append(label);if(p.hp<=0||p.life<=0){root.querySelectorAll('button').forEach(x=>x.disabled=true);let d=document.createElement('small');d.textContent='宠物无法行动';root.append(d);}};
 function update(){let b=state.battle;document.querySelector('.world-stage').classList.toggle('v20-fighting',!!b);controls.hidden=!b||!!(b.win||b.loss||b.resolved)||!state.skillLearned;let s=$('v20HeroSkill');if(!controls.hidden){let v=v17State(),key=Object.keys(v.skills).join('|');if(s.dataset.keys!==key){s.replaceChildren();for(let n of Object.keys(v.skills))if(V17_DEFS[n])s.add(new Option(n,n));s.dataset.keys=key;}s.value=v.selected;s.disabled=!!b.auto;}if(b){record(b.log);if(history.open)renderHistory();}else{history.open=false;}}
 const prevRefresh=refreshUI;refreshUI=function(){prevRefresh();update();};
 hud.addEventListener('change',e=>{let b=state.battle;if(!b||b.win||b.loss||b.resolved||b.auto)return;if(e.target.id==='v20HeroSkill'){let v=v17State();if(v.skills[e.target.value]){v.selected=e.target.value;saveState(true);refreshUI();}}else if(e.target.id==='v20PetSkill'&&state.pet){let p=state.pet;if(p.skillData.some(s=>s.name===e.target.value&&V07_ACTIVE.includes(s.name))){p.selectedSkill=e.target.value;b.petOrder='skill';saveState(true);renderPetOrders();refreshUI();}}});
 history.addEventListener('toggle',()=>{if(history.open)renderHistory();});
 const prevClose=closeBattle;closeBattle=function(){prevClose();update();};
 // The auto scheduler directly calls its original handler; UI refresh records both manual and auto rounds.
 update();
})();
