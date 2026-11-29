/* V0.38 original encounter background and identity correction. */
(function artInstall(){
'use strict';
const atlasMeta=new Map(V29_MODELS.map(m=>[m.k,m])),scenes=new WeakMap(),assetDir='./assets/roles38/',artImages=new Map();let extra=null;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const named={zuolixiong:'native8021',liehuzhang:'native1009',linyuanshan:'native1009',beishanren:'native1015',chuyunzi:'native1010',haojingan:'native1011',songbai:'native1013'};
const proven=new Set(['zuolixiong']); // source model name is the island lord role, not server NPC ID.
function asset(k){if(artImages.has(k))return artImages.get(k);const im=new Image();im.src=assetDir+k;artImages.set(k,im);return im;}
function mapImage(k,n){const src=assetDir+'map'+n+'-hd.jpg';A[k]=src;Object.defineProperty(img,k,{configurable:true,enumerable:true,get(){return asset('map'+n+'-hd.jpg');}});}
const ready=fetch(assetDir+'index.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('roles not installed');return r.json();}).then(d=>{if(d.version!==38||!d.roles)throw Error('invalid role index');extra=d.roles;mapImage('gallery-Smallmap_8-HD',8);mapImage('gallery-Smallmap_10-HD',10);return true;}).catch(()=>false);
function crop(i,view){
 const ww=view.ww||W,wh=view.wh||H,z=view.z||2.15;
 const w=Math.min(ww,W/z),h=Math.min(wh,H/z),x=clamp(view.x-w/2,0,ww-w),y=clamp(view.y-h/2,0,wh-h);
 return [i.naturalWidth*x/ww,i.naturalHeight*y/wh,i.naturalWidth*w/ww,i.naturalHeight*h/wh];
}
function scene(b){
 if(!scenes.has(b)){const p=state.player,m=currentMap();scenes.set(b,{map:state.map,key:m.bg,ww:worldWidth(),wh:H,z:state.map==='village'?2.15:2.65,x:p.x,y:p.y});}
 return scenes.get(b);
}
function background(c,b){
 const s=scene(b),hd=img[s.key+'-HD'],mini=img[s.key],i=hd?.complete&&hd.naturalWidth?hd:mini;
 c.save();if(i?.complete&&i.naturalWidth){const r=crop(i,s);c.drawImage(i,...r,0,0,W,H);}else{c.fillStyle='#78674a';c.fillRect(0,0,W,H);}
 const ornament=img['skin-battlebackground'];
 if(ornament?.complete&&ornament.naturalWidth){c.globalAlpha=.48;c.drawImage(ornament,0,0,ornament.naturalWidth,ornament.naturalHeight,0,(H-W*ornament.naturalHeight/ornament.naturalWidth)/2,W,W*ornament.naturalHeight/ornament.naturalWidth);}
 else {c.globalAlpha=.24;c.fillStyle='#4b261d';c.fillRect(0,0,W,H);}
 c.restore();return true;
}
function digits(c,kind,txt,x,y){
 const prefix=kind==='mana'?'skin-battlemp':'skin-battlehp',ims=[...txt].map(n=>img[prefix+(n==='-'?'nega':n==='+'?'plus':n)]);
 if(ims.some(i=>!i?.complete||!i.naturalWidth))return false;
 const s=.85,width=ims.reduce((n,i)=>n+i.naturalWidth*s,0);let dx=x-width/2;
 for(const i of ims){c.drawImage(i,dx,y-i.naturalHeight*s,i.naturalWidth*s,i.naturalHeight*s);dx+=i.naturalWidth*s;}return true;
}
function npcCandidate(n){return !!n?.v36&&!(proven.has(n.id)&&extra?.[named[n.id]]);}
function drawNPC(n,sc){
 const k=named[n.id],m=extra?.[k];if(!m)return false;
 const im=asset(m.src),preview=asset(k+'-p.webp'),a=m.actions.standRB||m.actions.standLT;if(!a?.length)return false;
 const i=a[Math.floor(performance.now()*m.fps/1000+n.x)%a.length],target=30*sc/.29,s=Math.min(target/m.standH,target*1.8/m.w);
 if(im.complete&&im.naturalWidth){ctx.drawImage(im,(i%m.cols)*m.w,Math.floor(i/m.cols)*m.h,m.w,m.h,n.x-m.w*s/2,n.y-m.h*s,m.w*s,m.h*s);return true;}
 if(preview.complete&&preview.naturalWidth){ctx.drawImage(preview,n.x-target*preview.naturalWidth/preview.naturalHeight/2,n.y-target,target*preview.naturalWidth/preview.naturalHeight,target);return true;}
 return false;
}
function identity(p){if(!p)return '';if(p.v36Identity==='落月医者')return 'moonhealer';if(p.v36Identity==='拜火教徒')return 'foxrabbit';return p.species;}
const oldRole=petRole;petRole=function(p){const k=identity(p);return k&&ORIGINAL_ROLES[k]?k:oldRole(p);};
function fixPets(){for(const p of state.pets||[]){const k=identity(p);if(k!==p.species&&ORIGINAL_ROLES[k])p.species=k;if(p.species==='foxrabbit'&&p.name==='白火狡兔')p.name='拜火教徒';}}
const oldLoad=loadState;loadState=function(...a){const r=oldLoad(...a);fixPets();return r;};
const oldRefresh=refreshUI;refreshUI=function(...a){fixPets();return oldRefresh(...a);};
const oldShow=showPanel;showPanel=function(t,b,a){const r=oldShow(t,b,a);if(/历史人形宠物|宠物模型详情/.test(t)){const n=document.createElement('p');n.className='v36-note';n.textContent='※ 未核实身份的造型仅为候选。拜火教徒、落月医者采用原始具名角色资源；历史名称与服务器数据仍须区分。';$('modalBody').append(n);}return r;};
window.V38_ART={version:'0.38',ready,crop,scene,background,digits,drawNPC,npcCandidate,identity,status:()=>({roles:Object.keys(extra||{}).length})};fixPets();
})();
