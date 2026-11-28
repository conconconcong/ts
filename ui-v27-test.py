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
 for w,h in [(390,844),(320,568),(844,390),(568,320),(1280,900)]:
  page.set_viewport_size({'width':w,'height':h});page.wait_for_timeout(120);page.evaluate('showStart()');page.wait_for_timeout(80)
  data=page.evaluate("""()=>{let s=$('startScreen').getBoundingClientRect(),c=document.querySelector('#startScreen .start-card').getBoundingClientRect(),b=$('newGameBtn').getBoundingClientRect();return {screen:[s.width,s.height],card:[c.x,c.y,c.width,c.height],button:[b.x,b.y,b.width,b.height],portrait:matchMedia('(max-width:700px) and (orientation:portrait)').matches,scroll:document.documentElement.scrollHeight-innerHeight}}""")
  if data['portrait']:
   ck(f'portrait entry full bleed {w}x{h}',abs(data['card'][2]-w)<=1 and abs(data['card'][1])<=1 and abs(data['card'][3]-h)<=1 and page.evaluate('document.documentElement.scrollTop===0 && getComputedStyle(document.documentElement).overflowY==='+'\"hidden\"'))
  else:ck(f'entry layout fits {w}x{h}',data['card'][0]<=w and data['card'][1]>=-1 and data['card'][1]+data['card'][3]<=h+1)
  ck(f'new game button visible {w}x{h}',data['button'][1]>=0 and data['button'][1]+data['button'][3]<=h+1)
  page.screenshot(path=str(root/f'v27-entry-{w}x{h}.png'))
  page.locator('#newGameBtn').click();page.wait_for_timeout(80)
  ck(f'character create fits {w}x{h}',page.locator('.char-card').evaluate("e=>{let r=e.getBoundingClientRect();return r.x>=-1&&r.y>=-1&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1}"))
  ck(f'create button visible {w}x{h}',page.locator('#createHeroBtn').evaluate("e=>{let r=e.getBoundingClientRect();return r.y>=0&&r.bottom<=innerHeight}"))
  page.screenshot(path=str(root/f'v27-character-{w}x{h}.png'))
  page.locator('[data-close=characterScreen]').click()
 # Actual character profile panel: no duplicate currency field, all existing data shown once.
 page.set_viewport_size({'width':390,'height':844});page.evaluate('startNew();createHero();state.silver=1234;state.equipment=["新手武器"];refreshUI();openPanel("character")');page.wait_for_timeout(120)
 ck('character panel opened',page.evaluate("!$('modalRoot').hidden&&$('modalCard').classList.contains('v27-character-panel')"))
 ck('character data unique',page.evaluate("""()=>{let t=$('modalBody').innerText;return (t.match(/银两/g)||[]).length===1&&t.includes('装备攻击加成')&&t.includes('装备防御加成')&&t.includes('1,234')&&t.includes('新手武器')}"""))
 page.screenshot(path=str(root/'v27-character-attributes.png'))
 page.locator('[data-v27-hero-tab=gear]').click();page.wait_for_timeout(80)
 ck('equipment tab displays all slots',page.evaluate("!$('modalRoot').hidden&&$('modalBody').innerText.includes('武器')&&$('modalBody').innerText.includes('衣服')&&$('modalBody').innerText.includes('鞋子')&&$('modalBody').innerText.includes('新手武器')"))
 page.screenshot(path=str(root/'v27-character-equipment.png'))
 page.locator('[data-v27-hero-tab=property]').click();ck('property tab returns',page.evaluate("$('modalBody').innerText.includes('装备攻击加成')"))
 for w,h in [(320,568),(844,390),(1280,900)]:
  page.set_viewport_size({'width':w,'height':h});page.wait_for_timeout(80)
  ck(f'character panel rotates {w}x{h}',page.locator('.v27-character-panel').evaluate("e=>{let r=e.getBoundingClientRect();return r.x>=0&&r.y>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1}"))
 page.locator('#modalClose').click()
 print('page errors',errors,flush=True);assert not errors
 b.close()
