from pathlib import Path
import re,base64,mimetypes
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent; s=(root/'index.html').read_text()
s=re.sub(r'<script src="([^\"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text()+'</script>',s)
s=re.sub(r'<link[^>]*href="([^\"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',s)
# Use a storage shim to test game state and prevent forbidden local URL navigation. Asset paths remain unchanged in deliverable.
s='<script>const store=new Map();Object.defineProperty(window,"localStorage",{value:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)}});</script>'+s
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); pg=b.new_page(viewport={'width':390,'height':844}); errors=[];pg.on('pageerror',lambda e: errors.append(str(e)))
 pg.set_content(s,wait_until='domcontentloaded',timeout=20000); pg.wait_for_timeout(300)
 print('boot',pg.evaluate('typeof v21Diagnostics'),errors); assert pg.evaluate('typeof v21Diagnostics')=='object'
 def ck(label,code):
  val=pg.evaluate(code); print(label,val); assert val, label
 ck('create',"()=>{startNew();createHero();return state.questIndex===0&&document.getElementById('startScreen').hidden&&state.tutorialEra==='2009-late'}")
 ck('legacy compatibility',"()=>{let raw=JSON.parse(localStorage.getItem('tianshuOfflineSave'));delete raw.tutorialEra;localStorage.setItem('tianshuOfflineSave',JSON.stringify(raw));return loadState()&&state.tutorialEra==='legacy'}")
 ck('quest duplicate guard',"()=>{dialogueAction('accept-ruohua');dialogueAction('finish-wangjin');dialogueAction('finish-wangjin');return state.questIndex===2&&state.inventory.filter(x=>x.name==='新手武器').length===1}")
 ck('duel and duplicate settlement',"()=>{startBattle('duel');state.cheats.oneHit=true;doBattleAction('attack');let x=state.silver;finishBattle(true);return state.questIndex===3&&state.silver===x}")
 ck('capture tutorial',"()=>{closeBattle();dialogueAction('finish-lvren');dialogueAction('finish-caoxue');dialogueAction('catch-tutorial');doBattleAction('capture');return state.questIndex===6&&state.pets.length===1}")
 ck('main quest travel',"()=>{closeBattle();for(let x of ['finish-pet-lesson','finish-guo','finish-liu-visit','finish-liu-story','finish-village-odd','finish-qiannan'])dialogueAction(x);changeMap('forest');dialogueAction('finish-sutie');dialogueAction('finish-xuhanwen');return state.questIndex===14&&monsters.length>0}")
 ck('quest completion',"()=>{for(let k of ['wildcat','rabbit','sheep'])for(let i=0;i<3;i++){startBattle(k);doBattleAction('attack');closeBattle();}changeMap('village');dialogueAction('finish-report');return state.questIndex===18}")
 ck('22 creatures',"()=>{let t=[];for(let m of ['forest','port','zone18']){changeMap(m);t.push(...monsters.map(x=>x.type));}return new Set(t).size===22}")
 ck('normal capture',"()=>{changeMap('port');state.cheats.captureGuaranteed=true;startBattle('goldcrab');doBattleAction('capture');return state.pets.some(p=>p.species==='goldcrab')}")
 ck('reload active encounter to map',"()=>{saveState(true);return loadState()&&state.battle===null&&$('battleHud').hidden&&state.pets.some(p=>p.species==='goldcrab')}")
 ck('save normalization',"()=>{let r=JSON.parse(localStorage.getItem('tianshuOfflineSave'));r.map='missing';r.player.hp=-5;r.inventory=[{name:'新手药品',count:3},{name:'新手药品',count:2}];let d=v21Diagnostics.normalize(r);return d.map==='village'&&d.player.hp===1&&d.inventory[0].count===5&&d.pet===d.pets.find(p=>p.id===d.pet.id)}")
 ck('recovery',"()=>{state.player.hp=1;state.pet.hp=0;openPanel('quests');document.querySelector('[data-v21=hub]').click();document.querySelector('[data-v21=heal]').click();return state.player.hp===state.player.maxHp&&state.pet.hp===state.pet.maxHp}")
 pg.on('dialog',lambda d:d.accept())
 ck('skill learning and capped book',"()=>{state.pet=state.pets.find(p=>p.species==='goldcrab');state.petActive=true;state.pet.skillData=[];state.pet.cultivation=20000;give04('宠物技能书·撕裂',2);v08Learn('撕裂');let s=state.pet.skillData.find(s=>s.name==='撕裂');if(!s)return false;s.rank=10;let c=v07Count('宠物技能书·撕裂');v07Action('book-撕裂');return v07Count('宠物技能书·撕裂')===c}")
 ck('ordinary wash',"()=>{let p=state.pet;give04('还童丹',1);let n=v07Count('还童丹');v07Action('rebirth');return p.level===1&&v07Count('还童丹')===n-1&&p.washHistory.length>0&&p.v16NativeApt}")
 ck('pet evolution',"()=>{let p=state.pet;state.silver=1000;let d=v14DraftFor(null,'goldcrab');d.level=10;d.quality='优秀';d.active=false;let q=v14Apply(d);let count=state.pets.length;let r=v15Evolve(p,[q.id],()=>0);return r.success&&state.pets.length===count-1&&p.evolution.exp===40}")
 ck('commission',"()=>{state.v21Commission={index:0,progress:0,total:0};changeMap('forest');state.cheats.oneHit=true;for(let i=0;i<2;i++){startBattle('wildcat');doBattleAction('attack');if(state.battle&&!state.battle.resolved&&!state.battle.win){state.battle.busyUntil=0;doBattleAction('attack')}closeBattle()}let q=v21Diagnostics.mission();if(q.progress<3)return false;openPanel('quests');document.querySelector('[data-v21=hub]').click();let silver=state.silver;document.querySelector('[data-v21=claim]').click();return state.silver===silver+50&&v21Diagnostics.mission().index===1}")
 ck('shop catalog',"()=>{return ['宠物内丹','内丹元气露','天赋精华·水魔爆','冰魄还童丹'].every(n=>V17_GOODS.some(x=>x[0]===n))}")
 ck('backup recovery',"()=>{saveState(true);localStorage.setItem('tianshuOfflineSave.backup',localStorage.getItem('tianshuOfflineSave'));localStorage.setItem('tianshuOfflineSave','bad');return loadState()&&state.questIndex===18}")
 for w,h in [(1280,900),(844,390),(390,844)]:
  pg.set_viewport_size({'width':w,'height':h}); ck('UI '+str(w)+'x'+str(h),"()=>{closeModal();openPanel('pet');let a=!$('modalRoot').hidden;closeModal();openPanel('inventory');let b=!$('modalRoot').hidden;closeModal();openPanel('skills');let c=!$('modalRoot').hidden;closeModal();return a&&b&&c}")
 ck('automatic round setup',"()=>{state.cheats.oneHit=false;state.cheats.godMode=true;state.petActive=false;changeMap('port');startBattle('goldcrab');for(let e of state.battle.enemies){e.hp=e.maxHp=100000}doBattleAction('auto');$('v06Rounds').value='5';$('v06PlayerAction').value='attack';$('v06PetAction').value='none';v06StartAuto();return state.battle.auto}")
 pg.wait_for_timeout(4800)
 ck('automatic stops at five',"()=>{let b=state.battle;return !b.auto&&b.autoRoundCount===5&&b.round===6}")
 ck('escape clears battle and timer',"()=>{doBattleAction('escape');return !state.battle&&$('battleHud').hidden&&!autoTimer}")
 print('errors',errors); assert not errors
 b.close()
