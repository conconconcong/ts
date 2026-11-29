(function petInstall(){
'use strict';
const H=V30_DATA.historical,esc=escapeHtml;
const oldOpen=openPanel;openPanel=function(k){const r=oldOpen(k);if(k==='pet'&&!state.battle){const a=$('modalActions');if(a&&!a.querySelector('[data-v36-pets]'))a.insertAdjacentHTML('beforeend','<button class="gold-btn" data-v36-pets>历史人形宠物</button>');}return r;};
function panel(){showPanel('历史人形宠物档案','<p class="v36-note">2009 年图鉴天赋表；未核实模型对应。人形宠物不在野外直接捕捉。本地招募是离线替代获取途径，每只 100 银两（非原版价格）。</p><div class="v36-quests">'+Object.values(H).map(x=>'<div class="v36-q"><b>'+esc(x.name)+'</b>'+x.groups.map((g,i)=>'<small>'+['B','A','S'][i]+'：'+esc(g.join('、')||'无')+'</small>').join('')+(x.name==='不留手'?'':'<button class="gold-btn" data-v36-recruit="'+esc(x.name)+'">本地招募 · 100银两</button>')+'</div>').join('')+'</div>',[['关闭','close']]);}
function recruit(n){if(state.battle||!H[n]||n==='不留手'||(state.silver||0)<100)return false;const d=H[n];state.silver-=100;let p=addPet(n);if(!p)p=state.pet;p.name=n;p.species=d.model;p.v36Identity=n;ensurePet(p);if(d.apt){p.aptitudes=Object.fromEntries(V07_KEYS.map(([k],i)=>[k,Math.round((d.apt[i][0]+d.apt[i][1])/2)]));p.v16NativeApt=true;}p.skillData=v07RollSkills(p);p.selectedSkill=p.skillData.find(s=>V07_ACTIVE.includes(s.name))?.name||'';v07PetStats(p,true);saveState(true);refreshUI();return true;}
$('modalRoot').addEventListener('click',e=>{let b=e.target.closest('[data-v36-pets],[data-v36-recruit]');if(!b||state.battle)return;if(b.hasAttribute('data-v36-pets'))return panel();if(recruit(b.dataset.v36Recruit)){showToast('已招募 '+b.dataset.v36Recruit);panel();}else showToast('银两不足或当前无法招募');});
window.V36_PETS={records:H,recruit,panel};
})();
