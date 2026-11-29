const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const p=fs.readFileSync('pet-v30.js','utf8'),g=fs.readFileSync('game-1.js','utf8'),d=fs.readFileSync('pet-v30-data.js','utf8');
const c={state:{petActive:true,player:{hp:100,maxHp:100},pet:{name:'测试宠',hp:100,mp:100,life:100,level:10,aptitudes:{strength:100,spirit:100},points:{strength:0,spirit:0,agility:0},cultivation:0,cultCap:100,skillData:[],selectedSkill:''},battle:null},V07_ACTIVE:[],V29_MODELS:[],V16_BEASTS:{},V14_SPECIES:{},V08_BOOKS:{},V14_SKILLS:[],V07_ITEMS:{},V11_DESC:{},performance:{now:()=>1},ensurePet(){},v16Apt:(p,k)=>p.aptitudes[k]||0,rand:(a,b)=>a,b05Alive:b=>b.enemies.filter(e=>e.hp>0&&!e.captured),B05_POS:[[245,255],[132,325],[300,390]],b05Hit:(b,e,n)=>{e.hp-=n;return n;},petTurn:()=>({damage:1,message:'普通攻击'}),v07PetStats(){},v20EnemyHit(){return {hero:1,pet:0}},v08Learn(){},v14DraftFor(){return {}},v14Render(){},v07Panel(){},v08BookPanel(){},showPanel(){},v07Pool(){},v07RollSkills(){},window:null};c.window=c;vm.createContext(c);
vm.runInContext(d+';globalThis.S=V30_DATA.skills',c);
const a=p.indexOf('const rankEffect='),z=p.indexOf('const enemyHit=',a);
assert.ok(a>0&&z>a);vm.runInContext('const active=n=>true;'+p.slice(a,z),c);
const pet=c.state.pet;
function round(name){pet.selectedSkill=name;pet.skillData=[{name,rank:1}];pet.mp=100;pet.life=100;const e=[0,1,2].map(index=>({hp:10000,index}));const b={round:1,petOrder:'skill',enemies:e,enemy:e[0],v08PetTarget:e[0]};c.state.battle=b;return {b,e,r:c.petTurn()}}
let w=round('水魔爆');assert.equal(pet.life,99);assert.equal(pet.mp,93);assert.equal(10000-w.e[1].hp,w.r.damage);assert.equal(10000-w.e[2].hp,w.r.damage);
const w0=w.r.damage;pet.aptitudes.spirit=100000;w=round('水魔爆');assert.ok(Math.abs(w.r.damage-w0)<50,'water physical scaling');
let s=round('注魔水冲');assert.equal(s.e[1].hp,10000);assert.equal(pet.life,100);
let poison=round('毒性穿刺');assert.equal(poison.e[0].v38DotKind,'中毒');assert.equal(poison.e[0].v08Bleed,3);assert.equal(poison.e[0].v39DotRound,1);assert.equal(pet.life,99);
let claw=round('利爪猛击');assert.equal(claw.e[0].v38DotKind,'流血');assert.equal(pet.life,100);
let fire=round('火魔爆');assert.equal(fire.e[1].v38DotKind,'灼烧');assert.equal(fire.e[2].v38DotKind,'灼烧');
let tick=g.slice(g.indexOf('function v08Tick('));tick=tick.slice(0,tick.indexOf('\n'));vm.runInContext(tick,c);let e=poison.e[0],before=e.hp,msg=[];c.v08Tick(poison.b,[[e,3,0,7,'流血']],msg);assert.equal(before-e.hp,7);assert.equal(e.v08Bleed,3);assert.ok(msg[0].includes('流血'));poison.b.round++;c.v08Tick(poison.b,[[e,3,0,7,'中毒']],[]);assert.equal(e.v08Bleed,2);
console.log('V0.39 production pet attacks and periodic damage passed');