/* V0.32 skill-specific provisional pet spell animation. No recovered original animation frames claimed. */
(function petEffects(){
'use strict';
const C={water:['#eaffff','#a2e8fc','#3f9be2','#3055a8'],fire:['#fff9b7','#ffd165','#f97c24','#be2f22'],wind:['#fffef0','#d3f5bc','#91cda2','#4e977b'],earth:['#fff0c1','#e1b06c','#95613b','#59442d'],thunder:['#fffde6','#e6e2ff','#9ba0ff','#6655b8'],dragon:['#fff2bb','#edc76e','#c38742','#88623b'],poison:['#ecffca','#a6df5b','#68983b','#46662c'],holy:['#fffdf4','#f3e7ae','#e3b95d','#9c793a'],dark:['#f5e0ff','#c6a0f2','#9460bd','#53326a'],mana:['#e5f7ff','#b3dfff','#6ca7e3','#4c629b'],heal:['#f5ffe7','#c5f7a5','#79c96a','#4d9957'],guard:['#ffffe8','#e3e9fd','#92a9db','#5a76ad']};
const names={'涌泉':'waterJet','泉涌':'waterJet','劫火':'fireStorm','生生不息':'blessing','龙吟':'protect','龙腾':'holyBuff','水魔爆':'waterSpirit','火魔爆':'fireStorm','风魔爆':'windSpirit','土魔爆':'earthRise','雷魔爆':'thunderStorm','龙息·乱':'dragonBreath','注魔水冲':'waterJet','灵幻龙爪':'dragonClaw','断月十字斩':'crossSlash','吸血魔刃':'bloodBlade','法力灼烧':'manaBurn','法力吸取（物理）':'manaDrain','法力吸取（法术）':'manaDrain','毒性穿刺':'venom','素莲':'venom','祈福':'blessing','九转回魂':'blessing','援护':'protect','火焰环绕':'flameGuard','智慧祷言':'manaPrayer','元素力量（迅捷）':'windBuff','元素力量（法术）':'holyBuff','灵力冲击（离线）':'spiritBolt','羊驼之声':'soundWave','喜洋羊之声':'soundWave','三倍速冲击':'triple','野蛮冲撞':'charge','野性冲撞':'charge','冲撞':'charge','撕咬':'bite','利爪猛击':'claw','撕裂':'claw','破甲':'armorBreak','野性穿刺':'pierce','压制':'charge'};
const duration={waterSpirit:[950,570],fireStorm:[960,560],windSpirit:[1000,590],earthRise:[920,540],thunderStorm:[900,530],dragonBreath:[1000,600],waterJet:[720,415],dragonClaw:[700,360],crossSlash:[740,400],bloodBlade:[740,400],manaBurn:[720,405],manaDrain:[780,440],venom:[680,360],blessing:[790,390],protect:[680,340],flameGuard:[780,390],manaPrayer:[760,380],windBuff:[720,360],holyBuff:[740,370],spiritBolt:[730,420],soundWave:[800,450],triple:[740,390],charge:[640,325],bite:[600,310],claw:[620,325],armorBreak:[660,330],pierce:[660,340]};
const melee=new Set(['crossSlash','bloodBlade','triple','charge','bite','claw','armorBreak','pierce','venom']);
const support={blessing:'heal',protect:'guard',flameGuard:'fire',manaPrayer:'mana',windBuff:'wind',holyBuff:'holy'};
const group=new Set(['waterSpirit','fireStorm','windSpirit','earthRise','thunderStorm','dragonBreath','soundWave']);
const colors={waterSpirit:'water',waterJet:'water',fireStorm:'fire',flameGuard:'fire',windSpirit:'wind',windBuff:'wind',earthRise:'earth',thunderStorm:'thunder',dragonBreath:'dragon',dragonClaw:'dragon',crossSlash:'holy',bloodBlade:'dark',manaBurn:'mana',manaDrain:'mana',venom:'poison',blessing:'heal',protect:'guard',manaPrayer:'mana',holyBuff:'holy',spiritBolt:'holy',soundWave:'wind',triple:'holy',charge:'earth',bite:'fire',claw:'fire',armorBreak:'holy',pierce:'holy'};
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const mix=(a,b,q)=>[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q];
const smooth=q=>q*q*(3-2*q);
function style(ev){return ev.who==='pet'&&ev.action==='skill'?names[ev.name]||null:null;}
function timing(ev){return duration[style(ev)]||null;}
function isMelee(ev){return melee.has(style(ev));}
function actualTargets(ev,b){
 const k=style(ev), hits=ev.hits||[];const targets=[...new Set(hits.length?(k==='blessing'?hits.filter(h=>h.type==='heal'):hits.filter(h=>h.type==='damage')).map(h=>h.target):(ev.targets||[]))];
 if(k==='protect'||k==='flameGuard'||['九转回魂','生生不息','龙吟','龙腾'].includes(ev.name)){return [state.player];}
 if(k==='manaPrayer'||k==='windBuff'||k==='holyBuff'||ev.name==='祈福')return [ev.caster];
 if(k==='blessing')return targets.length?targets:[ev.caster];
 return targets.length?targets:[ev.target].filter(Boolean);
}
function path(c,pts,color,width=1,opacity=1,close=false,fill=null){if(!pts.length)return;c.save();c.globalAlpha=clamp(opacity);c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(...pts[0]);for(let p of pts.slice(1))c.lineTo(...p);if(close)c.closePath();if(fill){c.fillStyle=fill;c.fill();}if(width>0)c.stroke();c.restore();}
function oval(c,x,y,rx,ry,col,a=1,w=1,fill=null){c.save();c.globalAlpha=clamp(a);c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(x,y,Math.max(.5,rx),Math.max(.5,ry),0,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill();}if(w>0)c.stroke();c.restore();}
function sprite(c,x,y,rx,ry,cols,a=1){c.save();c.globalAlpha=clamp(a);c.translate(x,y);c.scale(Math.max(.1,rx),Math.max(.1,ry));let g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,cols[0]);g.addColorStop(.24,cols[1]);g.addColorStop(.65,cols[2]);g.addColorStop(1,'#00000000');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();}
function spark(c,x,y,r,col,a){path(c,[[x-r,y],[x+r,y]],col,1.3,a);path(c,[[x,y-r],[x,y+r]],col,1.3,a);}
function particles(c,x,y,q,col,n,rx,ry,up=0){for(let i=0;i<n;i++){let a=i*2.399963,rr=(.25+(i*7%13)/17)*q;let xx=x+Math.cos(a)*rx*rr,yy=y+Math.sin(a)*ry*rr-up*q;oval(c,xx,yy,1.4+(i%3)*.65,1.3+(i%2)*.7,col[i%3],(1-q)*.8,0,col[i%3]);}}
function wave(c,x,y,q,p,phase=0){
 let a=clamp(q),w=30+66*a,h=26+30*Math.sin(a*Math.PI);
 let pts=[];for(let i=0;i<=24;i++){let u=i/24;pts.push([x+(u-.5)*w*2,y-14-Math.sin(u*Math.PI)*h+Math.sin(u*10+phase)*5]);}
 for(let i=24;i>=0;i--){let u=i/24;pts.push([x+(u-.5)*w*2,y+5+Math.sin(u*9+phase)*4]);}
 path(c,pts,p[1],1.7,(1-a)*.85,true,p[2]);
 const crest=pts.slice(0,25);path(c,crest,p[0],3,(1-a)*.95);particles(c,x,y-25,a,p,18,85,42,30);
}
function flames(c,x,y,q,p){
 let a=clamp(q),fade=1-a;
 for(let i=0;i<7;i++){const dx=(i-3)*13,height=(45+(i*13%31))*Math.sin(Math.PI*clamp(a*.8+.1)),yy=y+Math.sin(i*4)*8;let pts=[[x+dx-12,yy],[x+dx-8,yy-height*.45],[x+dx+Math.sin(a*8+i)*12,yy-height],[x+dx+9,yy-height*.48],[x+dx+13,yy]];path(c,pts,p[1],1,fade*.9,true,p[2]);sprite(c,x+dx,yy-height*.38,10,height*.4,p,fade*.65);}
 particles(c,x,y-35,a,p,22,82,60,55);
}
function cyclone(c,x,y,q,p){
 let a=clamp(q);for(let j=0;j<5;j++){let pts=[];for(let i=0;i<=28;i++){let u=i/28,angle=u*Math.PI*2.6+a*8+j*.9,r=(46-u*30)*(1+a*.3);pts.push([x+Math.cos(angle)*r,y-8-u*106+Math.sin(angle)*r*.23]);}path(c,pts,p[2],8,(1-a)*.48);path(c,pts,p[0],2.3,(1-a)*.88);}
 particles(c,x,y-42,a,p,20,90,68,22);
}
function lightning(c,x,y,q,p){
 let fade=1-q;for(let j=0;j<3;j++){let pts=[];for(let i=0;i<8;i++){pts.push([x+(j-1)*24+Math.sin(i*4.1+j*8)*19*(1-i/9),y-170+i*21]);}path(c,pts,p[3],12,fade*.45);path(c,pts,p[2],6,fade*.8);path(c,pts,p[0],2.3,fade);}
 sprite(c,x,y-22,53,35,p,fade*.62);particles(c,x,y-40,q,p,15,85,54);
}
function rocks(c,x,y,q,p){
 let a=clamp(q),fade=1-a;let r=15+55*a;
 const crack=[];for(let i=0;i<10;i++){let t=i/10*Math.PI*2;crack.push([x+Math.cos(t)*r*(i%2?.72:1.2),y+Math.sin(t)*r*.36]);}path(c,crack,p[3],3,fade,true);
 for(let i=0;i<8;i++){let angle=i*2.4,xx=x+Math.cos(angle)*(18+40*a),yy=y+Math.sin(angle)*15-60*Math.sin(Math.PI*a)*(0.55+(i%4)*.16);path(c,[[xx-10,yy+7],[xx-5,yy-7],[xx+4,yy-13],[xx+10,yy+5]],p[3],1.5,fade,true,p[i%2+1]);path(c,[[xx-5,yy-7],[xx+4,yy-13],[xx+2,yy+2]],p[0],1,fade*.7);}
}
function rays(c,x,y,q,p,kind){
 let a=clamp(q),fade=1-a;
 if(kind==='crossSlash'){for(let dir of [-1,1]){path(c,[[x-65,y-56-dir*47],[x+65,y-56+dir*47]],p[2],12,fade*.62);path(c,[[x-65,y-56-dir*47],[x+65,y-56+dir*47]],p[0],3,fade);}}
 else if(kind==='bite'){for(let side of [-1,1]){const xx=x+side*(23+12*a);path(c,[[xx-12,y-82],[xx,y-40],[xx+12,y-82]],p[1],3,fade,true,p[0]);}}
 else{const n=kind==='dragonClaw'||kind==='claw'||kind==='triple'?3:1;for(let i=0;i<n;i++){const d=(i-(n-1)/2)*15;c.save();c.globalAlpha=fade;c.strokeStyle=p[2];c.lineWidth=10*(1-a)+2;c.beginPath();c.moveTo(x-54,y-17+d);c.quadraticCurveTo(x+2,y-115+d,x+60,y-64+d);c.stroke();c.strokeStyle=p[0];c.lineWidth=2;c.stroke();c.restore();}}
 particles(c,x,y-55,a,p,12,70,43);
}
function impact(c,kind,x,y,q){
 const p=C[colors[kind]]||C.holy;const a=clamp(q),fade=1-a;
 switch(kind){
 case 'waterSpirit':wave(c,x,y,a,p,a*4);break;
 case 'waterJet':{sprite(c,x,y-48,28+42*a,20+22*a,p,fade*.9);particles(c,x,y-44,a,p,20,78,43,12);break;}
 case 'fireStorm':flames(c,x,y,a,p);break;
 case 'windSpirit':cyclone(c,x,y,a,p);break;
 case 'thunderStorm':lightning(c,x,y,a,p);break;
 case 'earthRise':rocks(c,x,y,a,p);break;
 case 'dragonBreath':{sprite(c,x,y-47,55+27*a,30+20*a,p,fade*.8);for(let i=0;i<4;i++){let r=20+i*14+25*a;oval(c,x,y-46,r,r*.44,p[i%3],fade*.65,2.4);}particles(c,x,y-40,a,p,18,80,40,18);break;}
 case 'venom':{for(let i=0;i<7;i++){let k=i*2.4;sprite(c,x+Math.cos(k)*31,y-34+Math.sin(k)*16-18*a,15+12*a,22,p,fade*.6);}particles(c,x,y-45,a,p,14,55,43,12);break;}
 case 'blessing':{for(let i=0;i<7;i++)spark(c,x+Math.sin(i*6)*31,y-24-i*9-a*42,6+(i%3),p[0],fade);sprite(c,x,y-38,40,70,p,fade*.45);break;}
 case 'protect':{oval(c,x,y-50,42+6*a,65,p[1],fade*.85,3);oval(c,x,y-50,36,58,p[0],fade*.55,1);break;}
 case 'flameGuard':{for(let i=0;i<9;i++){let t=i*2.4+a*7;sprite(c,x+Math.cos(t)*37,y-40+Math.sin(t)*20,13,26,p,fade*.65);}break;}
 case 'manaBurn':case 'manaDrain':case 'manaPrayer':case 'holyBuff':case 'windBuff':case 'spiritBolt':{sprite(c,x,y-46,24+35*a,38+20*a,p,fade*.65);particles(c,x,y-40,a,p,16,56,60,35);break;}
 case 'soundWave':{for(let i=0;i<4;i++){oval(c,x,y-45,14+i*11+45*a,10+i*7+25*a,p[i%3],fade*.8,2);}break;}
 default:rays(c,x,y,a,p,kind);break;
 }
}
function draw(c,ev,b,local,pos){
 const k=style(ev);if(!k)return false;
 const targets=actualTargets(ev,b),p=C[colors[k]]||C.holy,src=pos(b,ev.caster),impactAt=ev.impact,t=local-impactAt;
 if(local<0||local>impactAt+620)return true;
 c.save();
 if(local<impactAt){
 const q=clamp(local/impactAt);
 if(!isMelee(ev)){
 // Original CastLT frames handle the pose. Use a compact glow instead of the universal six-sided glyph.
 sprite(c,src[0]-13,src[1]-45,16+q*18,16+q*18,p,Math.sin(Math.PI*q)*.55);
 if(!support[k]&&targets.length){
 const dsts=targets.map(o=>pos(b,o)),center=dsts.reduce((sum,z)=>[sum[0]+z[0]/dsts.length,sum[1]+z[1]/dsts.length],[0,0]);
 if(k==='waterSpirit'||k==='windSpirit'||k==='fireStorm'||k==='earthRise'||k==='thunderStorm'){
   // Area spell: conjuration appears over the enemy formation, not one projectile per enemy.
   let x=center[0],y=center[1]-85;
   if(k==='waterSpirit')wave(c,x,y+30,q*.48,p,q*5);
   else if(k==='windSpirit')cyclone(c,x,y+55,q*.35,p);
   else if(k==='fireStorm')sprite(c,x,y-12,32+q*42,15+q*18,p,q*.6);
   else if(k==='earthRise')oval(c,x,center[1]+3,24+q*65,10+q*19,p[2],q*.7,2);
   else sprite(c,x,y-45,50+q*27,18,p,q*.5);
 }else if(k==='dragonBreath'){
   // A continuous breath, rather than a lightning strike. Fan follows the recorded targets.
   for(const z of dsts){let tip=mix([src[0]-28,src[1]-53],[z[0],z[1]-45],smooth(q));const dx=tip[0]-(src[0]-28),dy=tip[1]-(src[1]-53);
   path(c,[[src[0]-28,src[1]-53],[tip[0],tip[1]-14-q*12],[tip[0]+dy*.06,tip[1]+16+q*12]],p[1],1,q*.57,true,p[2]);
   path(c,[[src[0]-28,src[1]-53],tip],p[0],4,q*.8);sprite(c,tip[0],tip[1],18+q*20,13+q*13,p,.7);}
 }else if(k==='soundWave'){
   let tip=mix(src,center,smooth(q));for(let i=0;i<3;i++)oval(c,tip[0]+i*14,tip[1]-42,12+q*21,20+q*10,p[i],q*.7,2.1);
 }else{
   for(let z of dsts){const a=[src[0]-22,src[1]-50],d=[z[0],z[1]-48],tip=mix(a,d,smooth(q));tip[1]-=Math.sin(q*Math.PI)*24;
   if(k==='waterJet'){path(c,[a,mix(a,tip,.45),tip],p[2],13,.6);path(c,[a,tip],p[0],3.2,.9);}
   else if(k==='manaDrain'){path(c,[d,tip,a],p[2],3,.6);sprite(c,tip[0],tip[1],17,14,p,.8);}
   else sprite(c,tip[0],tip[1],18,13,p,.85);}
 }
 }
 }
 }else{
 const q=clamp(t/620);
 for(const target of targets){const [x,y]=pos(b,target);impact(c,k,x,y,q);}
 }
 c.restore();return true;
}
window.V32_PET_FX={version:'0.32',names,style,timing,isMelee,actualTargets,draw,impact,group};
})();
