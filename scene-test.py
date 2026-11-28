from pathlib import Path
import re,base64,mimetypes
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);pg=b.new_page(viewport={'width':1280,'height':900});errors=[];pg.on('pageerror',lambda e: errors.append(str(e)))
 s=(root/'index.html').read_text()
 s=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text()+'</script>',s)
 s=re.sub(r'<link[^>]*href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',s)
 # Test with browser content injection because host blocks real navigation.
 # Only inline assets needed for this scene; test all other logic separately.
 keys=set(re.findall(r'(?:\./)?assets/[A-Za-z0-9_.-]+\.(?:jpg|jpeg|png|webp)',s))
 # avoid enormous payload: include referenced artwork except all role frames not needed for village.
 from functools import lru_cache
 @lru_cache(None)
 def uri(path):
  f=root/path
  if not f.is_file():return path
  return 'data:'+str(mimetypes.guess_type(f.name)[0])+';base64,'+base64.b64encode(f.read_bytes()).decode()
 # map and all original referenced images, so screenshots use actual art.
 s=re.sub(r'(?:\./)?assets/[A-Za-z0-9_.-]+\.(?:jpg|jpeg|png|webp)',lambda m:uri(m[0]),s)
 import json
 art={f.name:uri('assets/'+f.name) for f in (root/'assets').glob('v18-*.png')}
 s=s.replace('const art=n=>`assets/v18-${n}.png`;', 'const V22_TEST_ART='+json.dumps(art)+';const art=n=>V22_TEST_ART[`v18-${n}.png`];')
 s='<script>const store=new Map();Object.defineProperty(window,"localStorage",{value:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)}});</script>'+s
 pg.set_content(s,wait_until='domcontentloaded',timeout=20000);pg.wait_for_timeout(300)
 def ck(label,code):
  val=pg.evaluate(code); print(label,val,flush=True);assert val,label
 ck('boot',"()=>typeof v22Scene==='object'")
 ck('create',"()=>{startNew();createHero();return state.mapGeometry===95&&Math.hypot(state.player.x-V22_SPAWN.x,state.player.y-V22_SPAWN.y)<.01&&!blocked(state.player.x,state.player.y)}")
 pg.wait_for_timeout(1200)
 ck('actual map loaded',"()=>imageReady('map-village-HD')&&img['map-village-HD'].naturalWidth===1350&&img['map-village-HD'].naturalHeight===1004")
 pg.screenshot(path=str(root/'desktop-village.png'))
 for id in ['ruohua','wangjin','lvren','caoxue','guo','liu','qiannan']:
  ck('path '+id,f"()=>{{let n=npcData.village.find(n=>n.id==='{id}');let p=findPath(state.player.x,state.player.y,n.x,n.y+5);return p.length>0&&p.every(q=>!blocked(q.x,q.y))&&Math.hypot(p.at(-1).x-n.x,p.at(-1).y-n.y)<25}}")
 ck('walk to Ruohua',"()=>{moveToNpc(npcData.village[0]);for(let i=0;i<2000&&playerPath.length;i++)updateMove(.05);return !$('modalRoot').hidden&&dialogueNpc?.id==='ruohua'}")
 pg.screenshot(path=str(root/'desktop-dialogue.png'))
 ck('accept welcome',"()=>{document.querySelector('[data-dialog-action=v23-welcome-accept]').click();return state.questIndex===0&&state.welcomeAccepted&&v23QuestMark(npcData.village[0])==='？'}")
 ck('complete welcome',"()=>{document.querySelector('[data-dialog-action=v23-welcome-finish]').click();return state.questIndex===1}")
 ck('walk to Wangjin',"()=>{moveToNpc(npcData.village[1]);for(let i=0;i<2000&&playerPath.length;i++)updateMove(.05);return !$('modalRoot').hidden&&dialogueNpc?.id==='wangjin'}")
 ck('gift weapon',"()=>{document.querySelector('[data-dialog-action=v23-weapon-gift]').click();return state.questIndex===2&&state.inventory.some(i=>i.name==='新手武器')&&!state.equipment.includes('新手武器')}")
 ck('equip required',"()=>{dialogueAction('v23-weapon-finish');return state.questIndex===2}")
 ck('equip from bag',"()=>{openPanel('inventory');document.querySelector('[data-v4-item=新手武器]').click();document.querySelector('[data-v4-equip=新手武器]').click();return state.equipment.includes('新手武器')}")
 ck('finish equipment',"()=>{interact(npcData.village[1]);document.querySelector('[data-dialog-action=v23-weapon-finish]').click();return state.questIndex===3&&!state.battle}")
 ck('clothes shoes',"()=>{interact(npcData.village[2]);document.querySelector('[data-dialog-action=v23-clothes]').click();interact(npcData.village[3]);document.querySelector('[data-dialog-action=v23-shoes]').click();return state.questIndex===5&&!state.equipment.includes('新手衣服')}")
 ck('gift pet',"()=>{interact(npcData.village[3]);document.querySelector('[data-dialog-action=v23-pet-gift]').click();return state.questIndex===6&&state.pets.length===1&&state.pet.species==='cat'&&!state.battle}")
 ck('skill gift',"()=>{interact(npcData.village[3]);document.querySelector('[data-dialog-action=finish-pet-lesson]').click();interact(npcData.village[4]);document.querySelector('[data-dialog-action=v23-skill-gift]').click();return state.questIndex===8&&state.player.level===5&&state.inventory.filter(x=>x.name.endsWith('二级技能书')).length===2}")
 ck('chief',"()=>{interact(npcData.village[5]);document.querySelector('[data-dialog-action=v23-chief]').click();return state.questIndex===10&&state.visitedForest}")
 ck('npc finder',"()=>{document.getElementById('v23Finder').click();return document.querySelectorAll('[data-v23-npc]').length===12&&document.querySelectorAll('[data-v23-npc]:disabled').length===5}")
 pg.screenshot(path=str(root/'desktop-npc-finder.png'))
 ck('search NPC',"()=>{document.getElementById('v23Search').value='吕仁';document.querySelector('[data-v23-find]').click();return document.querySelectorAll('[data-v23-npc]').length===1}")
 ck('walk to northern exit',"()=>{closeModal();let a=portalPos();let p=findPath(state.player.x,state.player.y,a.x,a.y);return p.length>0&&p.every(q=>!blocked(q.x,q.y))}")
 ck('save reload',"()=>{let x=state.player.x;saveState(true);return loadState()&&state.mapGeometry===95&&Math.abs(state.player.x-x)<1.1&&state.questIndex===10}")
 ck('old save migration',"()=>{let r=JSON.parse(localStorage.getItem('tianshuOfflineSave'));delete r.mapGeometry;r.player.x=700;r.player.y=250;localStorage.setItem('tianshuOfflineSave',JSON.stringify(r));return loadState()&&state.mapGeometry===95&&Math.hypot(state.player.x-V22_SPAWN.x,state.player.y-V22_SPAWN.y)<.01&&state.questIndex===10}")
 ck('map travel',"()=>{changeMap('forest');let a=state.map==='forest';changeMap('village');return a&&state.map==='village'&&Math.hypot(state.player.x-V22_SPAWN.x,state.player.y-V22_SPAWN.y)<.01}")
 for w,h in [(390,844),(844,390)]:
  pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(350);pg.screenshot(path=str(root/f'village-{w}x{h}.png'));ck(f'view {w}x{h}',"()=>imageReady('map-village-HD')&&document.querySelector('#world').getBoundingClientRect().width>0")
  ck(f'finder {w}x{h}',"()=>{document.getElementById('v23Finder').click();let b=document.getElementById('modalCard').getBoundingClientRect();return b.width<=innerWidth&&b.height<=innerHeight&&document.querySelectorAll('[data-v23-npc]').length===12}")
  pg.screenshot(path=str(root/f'finder-{w}x{h}.png'));pg.evaluate('closeModal()')
 print('errors',errors,flush=True);assert not errors;b.close()
