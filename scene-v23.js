/* V0.23: late-2009 documented tutorial; earlier save progression remains compatible.
   NPC coordinates below are historical reference, never treated as pixel positions. */
const v23QuestMark=n=>state.tutorialEra==='2009-late'&&state.questIndex===0&&n.id==='ruohua'?(state.welcomeAccepted?'？':'！'):'!';
(()=>{
const late=()=>state.tutorialEra==='2009-late';
const roster=[
 ['ruohua','若华','新手指导员','11,111','16,114'],['wangjin','王进','武器商','18,83','23,85'],['lvren','吕仁','防具商','17,62','22,62'],['caoxue','曹雪','杂货商','23,50','28,50'],['guo','郭不平','职业技能师','28,39','34,42'],['liu','刘大伯','村长','—','18,26'],['qiannan','钱南山','村民','—','21,13'],['lumancang','鲁满仓','仓库','27,136','32,136'],['yiwushang','易无伤','治疗','38,60','42,61'],['dinghu','丁虎','狩猎任务','—','28,26'],['daniu','大牛','村民','—','40,96'],['baoquanyu','包全誉','西影月任务','—','26,22']
];
const oldQuest=questInfo;
questInfo=function(){if(!late())return oldQuest();const q=state.questIndex;
 if(q===0)return ['欢迎来到天书世界',state.welcomeAccepted?'再次与若华交谈，完成欢迎任务。':'与若华交谈并领取欢迎任务。','ruohua','新月村'];
 if(q===2)return ['初入天书（二）',state.equipment.includes('新手武器')?'武器已装备，回去与王进交谈。':'打开物品栏，选择新手武器，点击装备。','wangjin','新月村'];
 if(q===5)return ['初入天书（五）','向曹雪了解宠物，领取新手伙伴。','caoxue','新月村'];
 if(q===6)return ['初入天书（六）','再次与曹雪交谈，了解宠物出战。','caoxue','新月村'];
 if(q===7)return ['初入天书（七）','前往职业技能师郭不平处，领取本职技能书。','guo','新月村'];
 if(q===8)return ['拜访村长','前往刘大伯处完成拜访任务。','liu','新月村'];
 return oldQuest();};
const baseShow=showDialogue;
showDialogue=function(title,txt,portrait,actions){
 // The five generic portraits from the old build are not mapped to their NPC identities.
 // Use an original standing-frame thumbnail only for a named role candidate.
 let n=dialogueNpc,role=n&&!['ruohua','guo'].includes(n.id)?ORIGINAL_ROLES[n.id]:null, f=role?.frames[role.actions.standRB[0]];
 baseShow(title,txt,null,actions);
 let root=$('modalCard');root.classList.add('v23-dialogue','v09-skinned');$('modalTitle').textContent='交 谈';
 const body=$('modalBody');const complete=(late()&&state.questIndex===0&&state.welcomeAccepted&&n?.id==='ruohua')||actions.some(a=>/^(finish-|v23-(weapon-gift|weapon-finish|clothes|shoes|pet-gift|skill-gift|chief))/.test(a[1]));
 const label=n?`${n.role}　${n.name}`:title;
 body.innerHTML=`<div class="v23-conversation"><section><div class="v23-person">${f?`<img src="${f.src}" alt="原版角色动作候选">`:'<div class="v23-no-avatar">模型<br>待核对</div>'}<b>${escapeHtml(label)}</b></div><div class="v23-speech">${escapeHtml(txt)}</div></section><section class="v23-functions"><b>功能：</b><strong class="v23-available">可接任务：</strong><div class="v23-questlist">${!complete?actions.filter(a=>a[1]!=='close').map(a=>`<button data-dialog-action="${a[1]}"><span>${a[1].startsWith('v23-')&&a[1]!=='v23-welcome-accept'?'？':'！'}</span>${escapeHtml(a[0])}</button>`).join(''):''}</div><strong class="v23-accepted">已接任务：</strong><div class="v23-questlist">${complete?actions.filter(a=>a[1]!=='close').map(a=>`<button data-dialog-action="${a[1]}"><span>？</span>${escapeHtml(a[0])}</button>`).join(''):''}</div><div class="dialogue-choices v23-extra"></div></section></div>`;
};
const baseInteract=interact;
interact=function(n){if(!n||state.battle)return;if(!late()){baseInteract(n);return;}let q=state.questIndex,a=null;
 if(n.id==='ruohua'&&q===0)a=[state.welcomeAccepted?'欢迎！完成这项任务后，沿着道路寻找王进。':'初来乍到，先熟悉天书世界。',[[state.welcomeAccepted?'完成：欢迎来到天书世界':'领取：欢迎来到天书世界',state.welcomeAccepted?'v23-welcome-finish':'v23-welcome-accept']]];
 else if(n.id==='wangjin'&&q===1)a=['先收下这把新手武器。打开物品栏装备上它，再来找我。',[['领取武器','v23-weapon-gift']]];
 else if(n.id==='wangjin'&&q===2)a=[state.equipment.includes('新手武器')?'已经装备好了，接下来去找防具商吕仁。':'要先把我赠送的新手武器装备到身上。',[[state.equipment.includes('新手武器')?'完成装备教学':'打开物品栏',state.equipment.includes('新手武器')?'v23-weapon-finish':'v23-open-bag']]];
 else if(n.id==='lvren'&&q===3)a=['收下这件衣服，记得在物品栏装备。接着去找曹雪。',[['领取衣服','v23-clothes']]];
 else if(n.id==='caoxue'&&q===4)a=['这双鞋送给你。再来找我了解宠物。',[['领取鞋子','v23-shoes']]];
 else if(n.id==='caoxue'&&q===5)a=['宠物能与你同行。我送你一个新手伙伴。',[['领取新手宠物','v23-pet-gift']]];
 else if(n.id==='guo'&&q===7)a=['这里有两本与你职业对应的二级技能书。先修炼一级技能，满足条件后才能学习二级。',[['领取本职技能书','v23-skill-gift']]];
 else if(n.id==='liu'&&q===8)a=['辛苦了。村外最近出现了一些怪事，有空来听我细说。',[['完成拜访村长','v23-chief']]];
 if(a){dialogueNpc=n;showDialogue(n.name+' · '+n.role,a[0],null,a[1]);return;}baseInteract(n);
};
const oldAction=dialogueAction;dialogueAction=function(a){
 if(!late()||!a.startsWith('v23-'))return oldAction(a);
 const q=state.questIndex,stages={'v23-welcome-accept':0,'v23-welcome-finish':0,'v23-weapon-gift':1,'v23-weapon-finish':2,'v23-open-bag':2,'v23-clothes':3,'v23-shoes':4,'v23-pet-gift':5,'v23-skill-gift':7,'v23-chief':8};
 if(state.battle||stages[a]!==q)return;
 if(a==='v23-welcome-accept'){if(state.welcomeAccepted)return;state.welcomeAccepted=true;saveState(true);refreshUI();interact(npcData.village.find(n=>n.id==='ruohua'));return;}
 if(a==='v23-welcome-finish'&&!state.welcomeAccepted)return;
 if(a==='v23-weapon-finish'&&!state.equipment.includes('新手武器')){showToast('请先装备新手武器');return;}
 closeModal();
 switch(a){case'v23-welcome-finish':setQuest(1);break;
 case'v23-weapon-gift':give04('新手武器',1,'item-weapon');setQuest(2);break;
 case'v23-open-bag':openPanel('inventory');break;
 case'v23-weapon-finish':setQuest(3);break;
 case'v23-clothes':give04('新手衣服',1,'item-armor');setQuest(4);break;
 case'v23-shoes':give04('新手鞋',1,'skill-4');setQuest(5);break;
 case'v23-pet-gift':{let p=addPet('新手宠物','pet-flying-cat');p.species='cat';v16RollPet(p,true);p.skillData=v07RollSkills(p);ensurePet(p);v07PetStats(p,true);setQuest(6);showToast('已获得新手宠物（当前使用原版普通猫模型）');break;}
 case'v23-skill-gift':{state.skillLearned=true;v17State();for(let t of V17_JOBS[state.player.job])give04(V17_TREES[t][0][0]+'二级技能书',1,'skill-1');state.player.level=Math.max(5,state.player.level);state.player.exp=0;setQuest(8);break;}
 case'v23-chief':setQuest(10);state.visitedForest=true;saveState(true);refreshUI();break;
 }
};
// Actually consume a gifted level-2 book only after a successful skill rank increase.
const oldItem=item04;item04=function(n){oldItem(n);let m=n.match(/^(.+)二级技能书$/),d=$('item04');if(!m||!V17_DEFS[m[1]]||!d)return;d.innerHTML=`<b>${escapeHtml(n)}</b><p>需要对应一级技能、熟练度及心法满足现有离线规则。</p><button class="gold-btn" data-v23-book="${escapeHtml(m[1])}">学习二级技能</button>`;};
$('modalRoot').addEventListener('click',e=>{let b=e.target.closest('[data-v23-book]');if(!b)return;let n=b.dataset.v23Book,i=state.inventory.find(x=>x.name===n+'二级技能书'&&x.count>0);if(!i||v17State().skills[n]?.rank!==1){showToast('需要对应一级技能，且尚未学会二级');return;}if(v17Learn(n)){if(!state.cheats.infiniteItems)i.count--;saveState(true);inv04();showToast(n+' 已学习二级');}});
// Historical roster; don't invent locations for unplaced NPCs.
function finder(filter=''){let group=npcData[state.map]||[],rows=state.map==='village'?roster:group.map(n=>[n.id,n.name,n.role,'—','—']);let q=filter.trim();showPanel('自动寻路',`<div class="v23-finder"><div class="v23-search"><input id="v23Search" placeholder="输入NPC姓名" value="${escapeHtml(filter)}"><button class="gold-btn" data-v23-find>查询</button></div><div class="v23-listhead">NPC名单 · 历史坐标参照</div>${rows.filter(x=>!q||x[1].includes(q)||x[2].includes(q)).map(([id,name,role,late,early])=>{let n=group.find(v=>v.id===id);return `<button class="v23-npc" data-v23-npc="${id}" ${n?'':'disabled'}><span><b>${name}</b>　${role}</span><small>${late!=='—'?late:early!=='—'?early+'（早期）':'未核实'} · ${n?'寻路（校对位置）':'位置待恢复'}</small></button>`;}).join('')||'<p>没有匹配的NPC</p>'}<p class="v4-note">历史坐标来自不同年代的资料，不能直接换算为当前像素坐标。未恢复的位置不会生成虚假的NPC。</p></div>`,[['关闭','close']]);$('modalCard').classList.add('v23-finder-card','v09-skinned');}
const tools=document.querySelector('.world-tools');if(tools){let b=document.createElement('button');b.id='v23Finder';b.textContent='寻';b.title='自动寻路 W';b.onclick=()=>{if(!state.battle)finder();};tools.prepend(b);}
$('modalRoot').addEventListener('click',e=>{if(e.target.closest('[data-v23-find]'))finder($('v23Search')?.value||'');let b=e.target.closest('[data-v23-npc]');if(b&&!state.battle){let n=(npcData[state.map]||[]).find(x=>x.id===b.dataset.v23Npc);if(n){closeModal();moveToNpc(n);}}});
document.addEventListener('keydown',e=>{if(!e.defaultPrevented&&!e.isComposing&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat&&e.key.toLowerCase()==='w'&&!state.battle&&$('startScreen').hidden&&$('characterScreen').hidden&&$('modalRoot').hidden&&!e.target?.closest?.('input,textarea,select,[contenteditable=true]')){e.preventDefault();finder();}});
window.v23Scene={mapId:95,roster,era:'2009-late',finder};window.v22Scene={mapId:95,sourceWidth:1350,sourceHeight:1004,spawn:{...V22_SPAWN},portal:{...V22_PORTAL},geometry:'provisional-road-mask'};
refreshUI();
})();
