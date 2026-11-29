/* V0.34 original atlas calibration; explicit evidence levels, no invented official IDs. */
const V34_FX_RULES={
  "水魔爆": {
    "ids": [
      "170601",
      "170602",
      "170603",
      "170604",
      "170605"
    ],
    "scope": "area",
    "default": "170601",
    "evidence": "历史截图视觉匹配；五个文件同一水灵造型，具体技能等级映射未证实",
    "verified": true
  },
  "喜洋羊之声": {
    "ids": [
      "173101",
      "173401"
    ],
    "scope": "area",
    "default": "173101",
    "evidence": "巴哈姆特历史截图带技能名称，带翼羊灵形象对应；色彩滤镜与两个变体的精确对应仍待校对",
    "verified": true
  },
  "羊驼之声": {
    "ids": [
      "173101",
      "173401"
    ],
    "scope": "area",
    "default": "173101",
    "evidence": "当前游戏的喜洋羊之声别名，沿用同一候选动画系列；非独立官方技能编号",
    "verified": true
  },
  "火魔爆": {
    "ids": [
      "171901",
      "175601",
      "177201",
      "173607"
    ],
    "scope": "area",
    "default": "171901",
    "evidence": "候选：火灵与群体火焰；尚无可靠技能编号对应截图",
    "verified": false
  },
  "风魔爆": {
    "ids": [
      "174701",
      "176001",
      "176201"
    ],
    "scope": "area",
    "default": "174701",
    "evidence": "候选：旋风、风刃；历史资料支持风之灵群攻机制，不证明这些编号",
    "verified": false
  },
  "土魔爆": {
    "ids": [
      "172001",
      "173608",
      "177501_rl"
    ],
    "scope": "area",
    "default": "172001",
    "evidence": "候选：地面岩石和多处爆裂",
    "verified": false
  },
  "雷魔爆": {
    "ids": [
      "176401",
      "176701",
      "177801"
    ],
    "scope": "area",
    "default": "176401",
    "evidence": "候选：多道雷击；并非官方映射",
    "verified": false
  },
  "龙息·乱": {
    "ids": [
      "173607",
      "175601",
      "178007"
    ],
    "scope": "area",
    "default": "173607",
    "evidence": "候选：火焰或龙形动画；历史说明为炙炎喷吐十字目标，精确动画未确认",
    "verified": false
  },
  "注魔水冲": {
    "ids": [
      "170501",
      "171801"
    ],
    "scope": "target",
    "default": "170501",
    "evidence": "候选：单个蓝色水灵；与水魔爆不同的单体动画",
    "verified": false
  },
  "灵幻龙爪": {
    "ids": [
      "171101_rl",
      "173201_rl",
      "178007"
    ],
    "scope": "target",
    "default": "171101_rl",
    "evidence": "候选：方向型能量冲击/龙形资源，未证实",
    "verified": false
  }
};
(function install(){
'use strict';
const registry=V34_FX_RULES,dir='./assets/fx33/',key='tianshu-fx34-settings';
let index=null,failed=false,settings={choices:{},trials:false},panel=null,raf=0;const cache=new Map();
try{const raw=JSON.parse(localStorage.getItem(key)||'null');if(raw&&typeof raw==='object'){settings.trials=raw.trials===true;for(const [n,id] of Object.entries(raw.choices||{}))if(registry[n]?.ids.includes(id))settings.choices[n]=id;}}catch{}
function persist(){try{localStorage.setItem(key,JSON.stringify(settings));}catch{}}
function getRule(name){const rule=registry[name];if(!rule)return null;const pick=settings.choices[name];if(!rule.verified&&!settings.trials&&!pick)return null;const id=rule.ids.includes(pick)?pick:rule.default;return {...rule,id,trial:!rule.verified};}
function load(id){if(cache.has(id)){const r=cache.get(id);cache.delete(id);cache.set(id,r);return r;}const a=index?.assets?.[id];if(!a)return null;const image=new Image(),r={a,image,ready:false};image.onload=()=>{r.ready=image.naturalWidth>=a.w*a.cols&&image.naturalHeight>=a.h*Math.ceil(a.frames/a.cols);};image.onerror=()=>{r.failed=true;};cache.set(id,r);image.src=dir+a.src;while(cache.size>7){let k=[...cache.keys()].find(k=>k!=='170601'&&k!==id);if(!k)break;cache.delete(k);}return r;}
function resolve(ev){if(ev.who!=='pet'||ev.action!=='skill')return null;if(ev.v35Atlas)return ev.v35Atlas;const rule=ev.v34Binding||getRule(ev.name);if(!rule)return null;const r=load(rule.id);return r?.ready?{...r,scope:rule.scope,trial:rule.trial}:null;}
function preload(name){const rule=getRule(name);if(rule){load(rule.id);window.V35_SOUND?.preload(rule.id);}}
function timing(ev){const rule=getRule(ev.name);if(!rule||ev.who!=='pet'||ev.action!=='skill')return null;const r=resolve(ev);if(!r)return null;ev.v35Atlas=r;ev.v33Original=r.a.id;window.V35_SOUND?.preload(r.a.id);ev.v34Binding={id:rule.id,scope:rule.scope,trial:rule.trial};ev.v34Source=rule.trial?'原版素材试配':'历史画面视觉匹配';const length=r.a.frames/r.a.fps*1000;return [180+length+80,180+Math.round(length*.53)];}
function targets(ev){const hits=(ev.hits||[]).filter(h=>h.type==='damage').map(h=>h.target);return [...new Set(hits.length?hits:[ev.target].filter(Boolean))];}
function frame(ctx,r,n,x,y,factor,flip=false){const a=r.a,i=Math.max(0,Math.min(a.frames-1,Math.floor(n)));ctx.save();ctx.translate(x,y);if(flip)ctx.scale(-1,1);ctx.drawImage(r.image,(i%a.cols)*a.w,Math.floor(i/a.cols)*a.h,a.w,a.h,-a.origin[0]*factor,-a.origin[1]*factor,a.w*factor,a.h*factor);ctx.restore();}
function placement(a,points,scope,formation){
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
 if(scope!=='area')return points.map(([x,y])=>({x,y,k:Math.min(.62/a.scale,170/a.w,160/a.h)}));
 const p=formation?.length?formation:points;if(!p.length)return [];
 const xs=p.map(z=>z[0]),ys=p.map(z=>z[1]),minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
 const k=Math.min(.62/a.scale,Math.max(255,maxX-minX+164)/a.w,Math.max(255,maxY-minY+198)/a.h,362/a.w,400/a.h);
 // Anchor to the complete opposing formation, not the current selected target or survivors.
 const x=clamp((minX+maxX)/2,14+a.origin[0]*k,392-(a.w-a.origin[0])*k),y=clamp((minY+maxY)/2-6,64+a.origin[1]*k,494-(a.h-a.origin[1])*k);
 return [{x,y,k}];
}
function draw(ctx,ev,b,local,pos){
 if(!ev.v33Original)return false;const r=resolve(ev);if(!r)return false;
 window.V35_SOUND?.tick(ev,b,local);
 const a=r.a,t=local-180;if(t<0||t>=a.frames/a.fps*1000)return true;
 const points=targets(ev).map(o=>pos(b,o));if(!points.length)return true;
 const full=r.scope==='area'?(b.enemies||[b.enemy]).filter(Boolean).map(o=>pos(b,o)):null;
 ctx.save();for(const q of placement(a,points,r.scope,full))frame(ctx,r,t*a.fps/1000,q.x,q.y,q.k);ctx.restore();return true;
}
function choose(name,id){if(!registry[name]?.ids.includes(id)||!index?.assets?.[id])return false;settings.choices[name]=id;persist();preload(name);return true;}
function reset(name){delete settings.choices[name];persist();preload(name);}
function enableTrials(v){settings.trials=!!v;persist();preloadCurrent();}
function preloadCurrent(){try{const n=state.pet?.selectedSkill;if(n)preload(n);}catch{}}
const ready=fetch(dir+'index.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('resource package not installed');return r.json();}).then(data=>{if(data.version!==33||!data.assets)throw Error('invalid index');index=data;load('170601');preload('喜洋羊之声');preloadCurrent();return true;}).catch(()=>{failed=true;return false;});
function close(){cancelAnimationFrame(raf);panel?.remove();panel=null;}
function gallery(){
 if(panel)return;
 const el=document.createElement('section');panel=el;el.className='fx33-gallery fx34-gallery';el.setAttribute('role','dialog');el.setAttribute('aria-label','原版特效校准');el.innerHTML='<header><b>原版技能特效 · 校准</b><button type="button" data-close>关闭</button></header><p data-info></p><label>技能 <select data-skill></select></label><p class="fx34-status" data-status></p><div class="fx34-choices" data-choices></div><label>原始动画编号 <select data-ids></select></label><canvas width="360" height="250" data-view></canvas><div class="fx34-controls"><button type="button" data-play>暂停</button><button type="button" data-restart>重播</button><label>速度 <select data-speed><option value="1">正常</option><option value="0.5">0.5 倍</option><option value="0.25">0.25 倍</option></select></label></div><label class="fx34-scrub">帧 <input data-frame type="range" min="0" max="0" value="0"><span data-frame-num></span></label><p data-note></p><div class="fx34-controls"><button type="button" data-apply>应用此候选</button><button type="button" data-reset>恢复默认</button></div><label class="fx34-trials"><input type="checkbox" data-trials>试用全部未核实的原版素材候选（可随时关闭）</label><small>仅视觉匹配的系列自动使用原始素材；试配仅修改动画，不影响技能效果、宠物或存档。所有 294 套可按编号预览。</small>';
 document.body.append(el);const $=q=>el.querySelector(q),info=$('[data-info]'),ids=$('[data-ids]'),skills=$('[data-skill]'),note=$('[data-note]'),canvas=$('canvas'),ctx=canvas.getContext('2d'),status=$('[data-status]'),choices=$('[data-choices]'),scrub=$('[data-frame]'),frameNum=$('[data-frame-num]'),apply=$('[data-apply]'),resetButton=$('[data-reset]'),play=$('[data-play]'),speed=$('[data-speed]');
 $('[data-close]').onclick=close;info.textContent='读取原版图集…';
 ready.then(ok=>{if(panel!==el)return;if(!ok){info.textContent='原版图集未加载，请刷新后再试。';ids.disabled=true;return;}
 const keys=Object.keys(index.assets);info.textContent=`原始路径 ${index.sourceCount} 条 · 已转换 ${keys.length} 套`;
 for(const [n,r] of Object.entries(registry))skills.add(new Option(n+(r.verified?' · 视觉匹配':' · 候选'),n));skills.add(new Option('全部原始编号',''));
 for(const k of keys)ids.add(new Option(k,k));
 let current='水魔爆';try{if(registry[state.pet?.selectedSkill])current=state.pet.selectedSkill;}catch{}
 skills.value=current;let last=performance.now(),cursor=0,playing=true,lastId='';
 function refresh(){let n=skills.value,rule=registry[n];choices.replaceChildren();if(!rule){status.textContent='未匹配技能的原始素材可自由预览';apply.disabled=true;resetButton.disabled=true;return;}
 let active=getRule(n);status.textContent=(rule.verified?'视觉匹配系列':'未核实候选')+' · '+rule.evidence+'；当前 '+(active?active.id+(active.trial?'（试配）':''):'重制动画');
 for(let id of rule.ids){if(!index.assets[id])continue;let btn=document.createElement('button');btn.type='button';btn.textContent=id;btn.setAttribute('aria-pressed',String(ids.value===id));btn.onclick=()=>{ids.value=id;cursor=0;playing=true;refresh();load(id);};choices.append(btn);}
 apply.disabled=!rule.ids.includes(ids.value);resetButton.disabled=!settings.choices[n];
 }
 function selectSkill(){let n=skills.value,rule=registry[n];if(rule)ids.value=getRule(n)?.id||rule.default;cursor=0;playing=true;refresh();load(ids.value);}
 skills.onchange=selectSkill;ids.onchange=()=>{cursor=0;playing=true;refresh();load(ids.value);};
 play.onclick=()=>{playing=!playing;play.textContent=playing?'暂停':'播放';};
 $('[data-restart]').onclick=()=>{cursor=0;playing=true;play.textContent='暂停';};
 scrub.oninput=()=>{playing=false;cursor=Number(scrub.value);play.textContent='播放';};
 apply.onclick=()=>{if(choose(skills.value,ids.value))refresh();};
 resetButton.onclick=()=>{reset(skills.value);selectSkill();};
 const trial=$('[data-trials]');trial.checked=settings.trials;trial.onchange=()=>{enableTrials(trial.checked);refresh();};
 selectSkill();
 function tick(now){if(panel!==el)return;const dt=Math.min(100,now-last);last=now;ctx.clearRect(0,0,360,250);const r=load(ids.value);if(lastId!==ids.value){lastId=ids.value;cursor=0;}if(r?.ready){const a=r.a,k=Math.min(340/a.w,230/a.h);if(playing)cursor=(cursor+dt*a.fps/1000*Number(speed.value))%a.frames;let i=Math.min(a.frames-1,Math.floor(cursor));frame(ctx,r,i,(360-a.w*k)/2+a.origin[0]*k,(250-a.h*k)/2+a.origin[1]*k,k);scrub.max=String(a.frames-1);scrub.value=String(i);frameNum.textContent=(i+1)+'/'+a.frames;note.textContent=a.path+' · '+a.fps+' fps'+(a.flags?.length?' · 未恢复 Flash 特性：'+a.flags.join('、'):'');}else note.textContent=r?.failed?'图集加载失败':'加载中…';raf=requestAnimationFrame(tick);}raf=requestAnimationFrame(tick);
 });
}
function attach(){const button=document.createElement('button');button.type='button';button.className='fx33-entry';button.textContent='原版特效';button.onclick=gallery;const target=document.querySelector('#battleHud .battle-top');if(target)target.append(button);}
attach();
if(typeof renderPetOrders==='function'){const old=renderPetOrders;renderPetOrders=function(...args){const result=old(...args);preloadCurrent();return result;};}
window.V33_ORIGINAL_FX={version:'0.35',ready,timing,draw,targets,placement,gallery,status:()=>({ready:!!index,failed,count:Object.keys(index?.assets||{}).length,choices:{...settings.choices},trials:settings.trials}),frame,registry,getRule,choose,reset,enableTrials,preload};
})();
