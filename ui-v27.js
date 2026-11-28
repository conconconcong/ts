(()=>{
 const start=$('startScreen'),char=$('characterScreen');
 // On a phone portrait, the full-bleed splash is the complete entry scene.
 // On resize, CSS adapts without rebuilding or discarding the user's name/class choice.
 const update=()=>{const portrait=matchMedia('(max-width:700px) and (orientation:portrait)').matches;start.classList.toggle('v27-portrait-entry',portrait);char.classList.toggle('v27-portrait-create',portrait);const lock=!start.hidden||!char.hidden||!$('modalRoot').hidden;document.documentElement.classList.toggle('v27-overlay-open',lock);document.body.classList.toggle('v27-overlay-open',lock);};
 const mo=new MutationObserver(update);for(const el of [start,char,$('modalRoot')])mo.observe(el,{attributes:true,attributeFilter:['hidden']});
 update();window.addEventListener('resize',update);window.visualViewport?.addEventListener('resize',update);
 let heroTab='property';
 const oldHero=hero04;
 hero04=function(){
  const p=state.player,g=gearStats(),exp=Math.max(0,Math.min(100,Number(p.exp)||0));
  const bar=(value,max,color)=>`<div class="v27-meter"><i style="width:${Math.max(0,Math.min(100,Number(value)/Math.max(1,Number(max))*100))}%;background:${color}"></i></div>`;
  const tabs=`<div class="v27-hero-tabs"><button class="${heroTab==='property'?'active':''}" data-v27-hero-tab="property">人物属性</button><button class="${heroTab==='gear'?'active':''}" data-v27-hero-tab="gear">装备栏</button></div>`;
  let content='';
  if(heroTab==='property'){
   content=`<div class="v27-character">
    <div class="v27-hero-head"><div><small>角色档案</small><b>${escapeHtml(p.name)}</b><span>${escapeHtml(p.job)} · Lv.${p.level}</span></div><strong>Lv.${p.level}</strong></div>
    <div class="v27-vitals">
     <section><div><b>气血</b><span>${p.hp}/${p.maxHp}</span></div>${bar(p.hp,p.maxHp,'#c84c43')}</section>
     <section><div><b>法力</b><span>${p.mp}/${p.maxMp}</span></div>${bar(p.mp,p.maxMp,'#4e86bd')}</section>
    </div>
    <section class="v27-exp"><div><b>历练进度</b><span>${Math.round(exp)}%</span></div>${bar(exp,100,'#b68b3d')}</section>
    <div class="v27-facts">
     <section><small>装备攻击加成</small><b>+${g.attack}</b></section>
     <section><small>装备防御加成</small><b>+${g.defense}</b></section>
     <section><small>银两</small><b>${(state.silver||0).toLocaleString('zh-CN')}</b></section>
     <section><small>已装备物品</small><b class="v27-equip">${(state.equipment||[]).length?state.equipment.map(escapeHtml).join('、'):'尚未装备'}</b></section>
    </div>
    <p class="v27-disclaimer">攻击、防御仅显示当前离线装备加成，不代表原版角色基础属性；职业成长和数值仍待原版数据库核实。</p>
   </div>`;
  }else{
   content=`<div class="v27-equipment-grid">${Object.entries(SLOT04).map(([slot,label])=>{let name=(state.equipment||[]).find(x=>GEAR04[x]?.slot===slot),gear=name&&GEAR04[name];return `<section><div class="v27-equip-icon">${gear?`<img src="${A[gear.icon]}" alt="">`:'<span>—</span>'}</div><div><small>${label}</small><b>${name?escapeHtml(name):'未装备'}</b>${gear?`<span>攻击 +${gear.attack}　防御 +${gear.defense}</span>`:''}</div></section>`;}).join('')}</div><p class="v27-disclaimer">装备名称与加成来自当前离线练习数据，尚未与原版服务端装备配置逐项核实。</p>`;
  }
  showPanel('人物属性',`${tabs}${content}`,[['打开背包','bag04'],['关闭','close']]);$('modalCard').classList.add('v27-character-panel','v19-hero-card');
 };
 $('modalRoot').addEventListener('click',e=>{let b=e.target.closest('[data-v27-hero-tab]');if(!b)return;heroTab=b.dataset.v27HeroTab;hero04();});
})();
