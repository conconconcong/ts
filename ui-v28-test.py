from pathlib import Path
import re,base64,mimetypes,json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
s=(root/'index.html').read_text()
s=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text()+'</script>',s)
s=re.sub(r'<link[^>]*href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',s)
from functools import lru_cache
@lru_cache(None)
def uri(path):
 f=root/path
 return 'data:'+str(mimetypes.guess_type(f.name)[0])+';base64,'+base64.b64encode(f.read_bytes()).decode() if f.is_file() else path
s=re.sub(r'(?:\./)?assets/[A-Za-z0-9_.-]+\.(?:jpg|jpeg|png|webp)',lambda m:uri(m[0]),s)
for v in ['v18','v19']:
 mapping={a.name[len(v)+1:-4]:uri('assets/'+a.name) for a in (root/'assets').glob(v+'-*.png')}
 s=s.replace('n=>`assets/'+v+'-${n}.png`','n=>('+json.dumps(mapping)+')[n]')
s='<script>const store=new Map();Object.defineProperty(window,"localStorage",{value:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)}});</script>'+s
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content(s,wait_until='domcontentloaded',timeout=30000);page.wait_for_timeout(250)
 def ck(name,ok):
  print(name,ok,flush=True);assert ok,name
 page.evaluate('startNew();createHero();state.skillLearned=true;state.player.level=30;let p=addPet("金钳蟹","pet-flying-cat");p.species="goldcrab";p.level=12;p.mutated=true;p.skillData=[{name:"水魔爆",rank:2,kind:"天赋"},{name:"撕裂",rank:1,kind:"普通"}];p.selectedSkill="水魔爆";state.pet=p;state.petActive=true;state.cheats.infiniteItems=false;give04("还童丹",2);give04("冰魄还童丹",1);give04("万化秘露",1);refreshUI();openPanel("pet")');page.wait_for_timeout(120)
 page.locator('[data-v07=tab-wash]').click();page.wait_for_timeout(120)
 for w,h in [(390,844),(320,568),(844,390),(568,320),(1280,900)]:
  page.set_viewport_size({'width':w,'height':h});page.wait_for_timeout(100)
  ck(f'wash window {w}x{h}',page.evaluate("()=>{let c=$('modalCard').getBoundingClientRect(),b=$('modalBody');return c.left>=0&&c.top>=0&&c.right<=innerWidth+1&&c.bottom<=innerHeight+1&&b.scrollWidth<=b.clientWidth+2&&document.querySelectorAll('[data-v28-wash]').length===3}"))
  if w in [390,844]:page.screenshot(path=str(root/f'v28-wash-{w}x{h}.png'))
 page.set_viewport_size({'width':390,'height':844});page.wait_for_timeout(100)
 initial=page.evaluate("JSON.stringify({p:state.pet,n:v07Count('还童丹')})")
 page.locator('[data-v28-wash=rebirth]').click();ck('confirmation shows exact pet and item','金钳蟹' in page.locator('.v28-confirm').inner_text())
 page.screenshot(path=str(root/'v28-confirm.png'))
 page.locator('[data-v28-cancel]').click();ck('cancel leaves pet and items intact',initial==page.evaluate("JSON.stringify({p:state.pet,n:v07Count('还童丹')})"))
 page.locator('[data-v28-wash=rebirth]').click();page.locator('[data-v28-confirm]').click();page.wait_for_timeout(200)
 ck('rebirth consumes once and records comparison',page.evaluate("state.pet.level===1&&v07Count('还童丹')===1&&!!document.querySelector('.v28-result')&&state.pet.washHistory[0].item==='还童丹'"))
 page.screenshot(path=str(root/'v28-wash-result.png'))
 apt=page.evaluate('JSON.stringify(state.pet.aptitudes)');page.locator('[data-v28-wash=ice]').click();page.locator('[data-v28-confirm]').click();page.wait_for_timeout(150)
 ck('ice wash preserves aptitudes',page.evaluate('JSON.stringify(state.pet.aptitudes)')==apt and page.evaluate("v07Count('冰魄还童丹')===0&&document.querySelector('[data-v28-wash=ice]').disabled"))
 level=page.evaluate('state.pet.level');apt=page.evaluate('JSON.stringify(state.pet.aptitudes)');page.locator('[data-v28-wash=washSkill]').click();page.locator('[data-v28-confirm]').click();page.wait_for_timeout(150)
 ck('skill wash preserves level and aptitudes',page.evaluate('state.pet.level')==level and page.evaluate('JSON.stringify(state.pet.aptitudes)')==apt and page.evaluate("v07Count('万化秘露')===0"))
 page.evaluate("state.pet.skillData=[{name:'水魔爆',rank:2,kind:'天赋'},{name:'撕裂',rank:1,kind:'普通'}];state.pet.selectedSkill='水魔爆';v07Panel()")
 page.locator('[data-v07=tab-detail]').click();page.wait_for_timeout(160);page.locator('[data-v07-skill="1"]').click();page.wait_for_timeout(160)
 ck('viewed skill distinct from battle skill',page.evaluate("document.querySelector('.v28-skill-info').innerText.includes('撕裂 Lv.1')&&document.querySelector('.v28-skill-info').innerText.includes('出战：水魔爆')&&document.querySelectorAll('[data-v07-skill]')[0].classList.contains('v28-equipped-skill')"))
 page.locator('.v28-skill-info').scroll_into_view_if_needed();page.screenshot(path=str(root/'v28-skill.png'))
 page.locator('[data-v07=equipSkill]').click();page.wait_for_timeout(120);ck('equip selected skill updates marker',page.evaluate("state.pet.selectedSkill==='撕裂'&&document.querySelectorAll('[data-v07-skill]')[1].classList.contains('v28-equipped-skill')"))
 page.locator('#modalClose').click();page.evaluate("changeMap('forest');startBattle('rabbit');refreshUI()");page.wait_for_timeout(100)
 ck('battle pet selected skill',page.evaluate("$('v20PetSkill').value==='撕裂'&&!$('v20PetSkill').disabled"))
 page.evaluate('state.battle.auto=true;refreshUI()');ck('auto locks manual pet commands',page.evaluate("$('v20PetSkill').disabled&&[...$('petOrder').querySelectorAll('[data-order]')].every(b=>b.disabled)"))
 page.evaluate('state.battle.auto=false;refreshUI()');ck('auto stop unlocks commands',page.evaluate("!$('v20PetSkill').disabled&&![...$('petOrder').querySelectorAll('[data-order]')].some(b=>b.disabled)"))
 page.evaluate('state.pet.hp=0;refreshUI()');ck('downed pet commands disabled',page.evaluate("$('v20PetSkill').disabled&&[...$('petOrder').querySelectorAll('[data-order]')].every(b=>b.disabled)"))
 page.screenshot(path=str(root/'v28-battle.png'));print('page errors',errors,flush=True);assert not errors;b.close()
