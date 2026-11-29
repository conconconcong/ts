(function worldInstall(){
'use strict';
const D=V36_WORLD_DATA,M=D.maps,E=D.enemies,T=D.tasks,START=18,END=D.end;
const esc=escapeHtml;
function npc(row,scale=1){const [id,name,role,x,y,model,historical]=row;return{id,name,role,x:x*scale,y:y*scale,model,historical,v36:true,mark:'',color:'#b8b2a1',hair:'#48392f'};}
for(const row of D.village)if(!npcData.village.some(n=>n.id===row[0]))npcData.village.push(npc(row,V22_VS));
for(const [key,m] of Object.entries(M)){
 const bg=key==='lingchang'?'map-12':'gallery-Smallmap_'+m.asset;
 mapData[key]={name:m.name,bg,sub:'原版地形候选 #'+m.asset+' · 地名绑定待核实',obstacles:[]};
 npcData[key]=m.npcs.map(x=>npc(x));
 roads[key]=m.paths.flatMap(path=>path.slice(1).map((b,i)=>[...path[i],...b,72]));
}
for(const [k,e] of Object.entries(E))FIELD_SPEC[k]={name:e.name,hp:e.hp};
const oldEnemy=enemyRole;enemyRole=function(b){return E[b.kind]?.model||oldEnemy(b);};
const oldSpawn=spawnMonsters;spawnMonsters=function(){
 const m=M[state.map];if(!m)return oldSpawn();
 monsters=m.mobs.map(([type,x,y],i)=>{const a=nearestWalkable(x,y);return {id:'v36-'+state.map+'-'+i,type,name:E[type]?.name||FIELD_SPEC[type]?.name||V16_BEASTS[type]?.[0]||type,model:E[type]?.model,x:a.x,y:a.y,dead:false};});
};
const oldStart=startBattle;startBattle=function(kind,ref){
 if(state.battle)return;
 oldStart(kind,ref);const b=state.battle;if(!b)return;
 const e=E[kind];if(e&&b.enemies){
  if(e.boss)b.enemies=[b.enemies[0]];
  for(const [i,o] of b.enemies.entries()){o.index=i;o.role=e.model;o.catchable=e.capture!==false;o.name=e.name;o.hp=o.maxHp=e.hp;o.attackType=e.magic?'magic':'physical';}
  b.enemy=b.enemies[0];b.selected=0;b05Render(b);
 }
 for(const o of b.enemies||[b.enemy])if(o){o.maxMp=Math.max(20,Math.round(o.maxHp*.45));o.mp=o.maxMp;if(!o.attackType)o.attackType='physical';}
};
const oldChange=changeMap;
function unlocked(k){return !M[k]||state.questIndex>=M[k].open;}
changeMap=function(k){
 if(!M[k])return oldChange(k);if(state.battle){showToast('请先结束战斗');return;}if(!unlocked(k)){showToast('完成相应主线后开放');return;}
 state.map=k;playerPath=[];moveNpc=null;moveTarget=null;Object.assign(state.player,{x:M[k].spawn[0],y:M[k].spawn[1],moving:false});petVisual=null;spawnMonsters();closeModal();refreshUI();saveState(true);syncMusic();showToast('进入 '+M[k].name);
};
const oldPortalPos=portalPos;portalPos=function(){if(M[state.map]){let [x,y]=M[state.map].spawn;return{x,y};}return oldPortalPos();};
function neighbors(k){return M[k]?.links||(k==='village'?['forest','west','island']:k==='forest'?['village']:['village']);}
function regionButton(k){let m=mapData[k];if(!m)return '';let open=unlocked(k)&&(k!=='forest'||state.visitedForest);return '<button class="v36-map" data-v36-travel="'+k+'" '+(open?'':'disabled')+'><img loading="lazy" src="'+esc(A[m.bg]||'')+'"><b>'+esc(m.name)+'</b><small>'+(open?(M[k]?'地形候选':'已开放'):'主线未解锁')+'</small></button>';}
const oldPortal=openPortalPanel;openPortalPanel=function(){if(state.questIndex<START&&!M[state.map])return oldPortal();showPanel('地图传送','<div class="v36-maps">'+neighbors(state.map).map(regionButton).join('')+'</div><p class="v36-note">连接按历史区域关系及本地任务解锁配置。</p>',[['关闭','close']]);};
const oldWorld=showMapPanel;showMapPanel=function(){showPanel('天书世界地图','<div class="v36-maps">'+['village','forest',...Object.keys(M)].map(regionButton).join('')+'</div><p class="v36-note">西影月至灵昌城使用原版地形候选，名称绑定与碰撞尚未确认。</p><button class="gold-btn" data-v36-gallery>原版资源地图索引 / 旧试走区</button>',[['关闭','close']]);};
$('worldMapBtn').onclick=()=>showMapPanel();$('portalBtn').onclick=()=>openPortalPanel();
const count=n=>state.inventory.filter(x=>x.name===n).reduce((a,x)=>a+Math.max(0,Number(x.count)||0),0);
const missing=t=>t?.collect.find(x=>count(x[2])<x[3]);
function target(){const t=T[state.questIndex-START];if(!t)return null;const c=missing(t);return c?{map:c[0],id:c[1],name:E[c[1]]?.name||FIELD_SPEC[c[1]]?.name||V16_BEASTS[c[1]]?.[0]||c[1],mob:true}:{map:t.map,id:t.npc,name:npcName(t.npc),mob:false};}
function text(t){const c=t.collect.map(x=>x[2]+' '+Math.min(count(x[2]),x[3])+'/'+x[3]).join('，');return t.desc+(c?'（'+c+'）':'');}
const oldQuest=questInfo;questInfo=function(){if(state.questIndex<START)return oldQuest();const t=T[state.questIndex-START],a=target();return t?[t.title,text(t),a.id,mapData[a.map].name]:['本章完成','已抵达灵昌城。可返回各地探索与捕捉宠物。','liuchangshou','灵昌城'];};
function find(){if(state.battle)return showToast('请先结束战斗');const a=target();if(!a)return showToast('本章已完成');if(state.map!==a.map){changeMap(a.map);if(state.map!==a.map)return;}closeModal();if(a.mob){let m=monsters.find(x=>x.type===a.id&&!x.dead);if(m)moveTo(m.x,m.y,m);else showToast('等待怪物刷新，或重新进入该地图');}else{const n=npcData[a.map].find(x=>x.id===a.id);if(n)moveToNpc(n);}}
const oldFind=$('findTargetBtn').onclick;$('findTargetBtn').onclick=()=>state.questIndex>=START?find():oldFind();
function consume(n,c){for(const i of state.inventory)if(i.name===n&&c>0){const d=Math.min(c,i.count);i.count-=d;c-=d;}}
let dialog=null;
function advance(id){
 const t=T[state.questIndex-START];if(!t||state.battle||id!==t.npc||state.map!==t.map||missing(t))return false;
 if(t.title.includes('净化准备'))for(const n of ['仙树之种','仙树露水','纯正之心']){if(count(n)<1)return false;}
 if(t.title.includes('净化准备'))for(const n of ['仙树之种','仙树露水','纯正之心'])consume(n,1);
 for(const [, ,n,c] of t.collect)consume(n,c);for(const [n,c] of t.gift)give04(n,c);
 if(t.title==='黑水危机（九）')consume('净化凭证',1);if(t.title==='修真往事（八）')consume('引荐信',1);
 const p=state.player;if(t.level&&p.level<t.level){const d=t.level-p.level;p.level=t.level;p.maxHp+=12*d;p.maxMp+=5*d;p.hp=p.maxHp;p.mp=p.maxMp;}
 state.silver=(state.silver||0)+20+2*(state.questIndex-START);gainXP(35);dialog=null;closeModal();setQuest(state.questIndex+1);saveState(true);return true;
}
const oldInteract=interact;interact=function(n){
 if(!n?.v36&&!(state.questIndex>=START&&T[state.questIndex-START]?.npc===n?.id))return oldInteract(n);
 if(state.battle)return;dialog=n.id;const t=T[state.questIndex-START],match=t?.npc===n.id&&state.map===t.map;
 showPanel(n.name+' · '+n.role,'<div class="v36-dialog"><h3>'+esc(n.name)+'</h3><p>'+esc(match?text(t):'欢迎来到'+mapData[state.map].name+'。')+'</p>'+(match?'<button class="gold-btn" data-v36-turnin="'+esc(n.id)+'" '+(missing(t)?'disabled':'')+'>'+ (missing(t)?'尚未完成收集':'完成任务')+'</button>':'')+'<p class="v36-note">历史 NPC 名称；位置、对话与角色模型为本地候选复刻。</p></div>',[['关闭','close']]);
};
function credit(b,win,kind){
 if(!win||!b||b.v36Credited)return;b.v36Credited=true;const t=T[state.questIndex-START];if(!t)return;
 const kills=b.enemies?Number(b.defeatedCount)||0:(kind!=='capture'&&b.enemy?.hp<=0?1:0);if(!kills)return;
 let gains=[];for(const [map,type,item,need] of t.collect){if(map!==state.map||type!==b.kind)continue;const n=Math.min(kills,Math.max(0,need-count(item)));if(n){give04(item,n);gains.push(item+' ×'+n);}}
 if(gains.length){$('winText').textContent+=' 获得任务物品：'+gains.join('、');refreshUI();saveState(true);}
}
const oldFinish=finishBattle;finishBattle=function(w,k){let b=state.battle;oldFinish(w,k);credit(b,w,k);};
const oldMulti=b05Finish;b05Finish=function(b,w){oldMulti(b,w);credit(b,w,'');};
const oldRefresh=refreshUI;refreshUI=function(){oldRefresh();if(state.questIndex>=START){const a=target();$('questCount').textContent='主线 · '+Math.min(state.questIndex-START,T.length)+'/'+T.length;$('questTarget').textContent=a?'目标：'+a.name+' · '+mapData[a.map].name:'本章完成';$('findTargetBtn').textContent='前往任务目标';$('portalBtn').textContent='地图传送';}};
const oldPanel=openPanel;openPanel=function(k){if(k==='quests'&&state.questIndex>=START){const t=T[state.questIndex-START];showPanel('主线任务','<div class="v36-quests">'+T.map((q,i)=>'<div class="v36-q '+(i===state.questIndex-START?'current':'')+'"><b>'+esc(q.title)+'</b><small>'+(i<state.questIndex-START?'已完成':i===state.questIndex-START?esc(text(q)):'未开启')+'</small></div>').join('')+'</div>'+(t?'<button class="gold-btn" data-v36-find>前往当前任务</button>':''),[['关闭','close']]);return;}return oldPanel(k);};
const oldAction=actionClick;actionClick=function(a){if(a==='find-target'&&state.questIndex>=START)return find();if(a==='portal-go'&&state.questIndex>=START)return openPortalPanel();return oldAction(a);};
$('modalRoot').addEventListener('click',e=>{const x=e.target.closest('[data-v36-travel],[data-v36-gallery],[data-v36-turnin],[data-v36-find]');if(!x||state.battle)return;if(x.hasAttribute('data-v36-gallery'))return oldWorld();if(x.hasAttribute('data-v36-find'))return find();if(x.dataset.v36Travel)return changeMap(x.dataset.v36Travel);if(x.dataset.v36Turnin&&dialog===x.dataset.v36Turnin){if(!advance(dialog))showToast('任务条件尚未满足');}});
window.V36_WORLD={maps:M,tasks:T,end:END,target,advance,unlocked,credit,find};
})();
