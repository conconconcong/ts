from pathlib import Path
import re,base64,mimetypes,json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
s=(root/'index.html').read_text();s=re.sub(r'<script src="([^\"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text()+'</script>',s);s=re.sub(r'<link[^>]*href="([^\"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',s)
from functools import lru_cache
@lru_cache(None)
def uri(path):
 f=root/path
 return 'data:'+str(mimetypes.guess_type(f.name)[0])+';base64,'+base64.b64encode(f.read_bytes()).decode() if f.is_file() else path
s=re.sub(r'(?:\./)?assets/[A-Za-z0-9_.-]+\.(?:jpg|jpeg|png|webp)',lambda m:uri(m[0]),s)
for v in ['v18','v19']:
 mapping={a.name[len(v)+1:-4]:uri('assets/'+a.name) for a in (root/'assets').glob(v+'-*.png')};s=s.replace('n=>`assets/'+v+'-${n}.png`','n=>('+json.dumps(mapping)+')[n]')
s='<script>const store=new Map();Object.defineProperty(window,"localStorage",{value:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)}});</script>'+s
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(s,wait_until='domcontentloaded',timeout=30000);page.wait_for_timeout(200)
 def ck(label,ok):
  print(label,ok,flush=True);assert ok,label
 def bounds(sel):
  return page.locator(sel).evaluate("el=>{let r=el.getBoundingClientRect();return r.left>=-1&&r.top>=-1&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1&&r.height>0}")
 for w,h in [(390,844),(844,390),(320,568),(568,320),(1280,900)]:
  page.set_viewport_size({'width':w,'height':h});page.wait_for_timeout(200);page.evaluate('showStart()');page.wait_for_timeout(100)
  ck(f'start {w}x{h} fits',bounds('.start-card'));page.locator('#newGameBtn').scroll_into_view_if_needed();ck(f'new game {w}x{h} visible',bounds('#newGameBtn'));page.screenshot(path=str(root/f'entry-{w}x{h}.png'))
  page.locator('#newGameBtn').click();ck(f'character {w}x{h} fits',bounds('.char-card'));ck(f'create button {w}x{h} visible',bounds('#createHeroBtn'));page.screenshot(path=str(root/f'character-{w}x{h}.png'))
  page.locator('[data-close=characterScreen]').click();ck(f'close returns to start {w}x{h}',page.evaluate("!$('startScreen').hidden&&$('characterScreen').hidden"))
 page.set_viewport_size({'width':390,'height':844});page.wait_for_timeout(200);page.locator('#newGameBtn').click();page.keyboard.press('Escape');ck('escape returns to start',page.evaluate("!$('startScreen').hidden&&$('characterScreen').hidden"))
 page.locator('#newGameBtn').click();page.locator('[data-class="修真"]').click();ck('class selection accessible',page.locator('[data-class="修真"]').get_attribute('aria-checked')=='true');page.locator('[data-class="修真"]').focus();page.keyboard.press('ArrowRight');ck('class arrow selection',page.locator('[data-class="术士"]').get_attribute('aria-checked')=='true');page.locator('#heroName').fill('测试旅人');page.locator('#createHeroBtn').click();ck('actual create selected job',page.evaluate("state.player.job==='术士'&&state.player.name==='测试旅人'"))
 page.locator('.v25-chat-toggle').click();page.locator('#chatInput').fill('');page.locator('#chatInput').press_sequentially('cbpkqmgw');ck('chat shortcuts suppressed',page.evaluate("$('modalRoot').hidden&&$('chatInput').value==='cbpkqmgw'"));page.locator('.v25-chat-toggle').click();page.locator('#v23Finder').click();page.locator('#v23Search').press_sequentially('cbpkqmgw');ck('search shortcuts suppressed',page.evaluate("!$('modalRoot').hidden&&$('v23Search').value==='cbpkqmgw'"))
 page.evaluate("showToast('测试：此操作需要道具')");ck('modal notice visible',page.locator('.v26-modal-notice').is_visible());page.screenshot(path=str(root/'modal-notice-390x844.png'));ck('background inert',page.evaluate("$('app').inert"));page.locator('#modalClose').click();ck('modal close restores background',page.evaluate("$('modalRoot').hidden&&!$('app').inert"));page.locator('body').press('p');ck('game shortcut still opens pet',page.evaluate("!$('modalRoot').hidden&&$('modalTitle').textContent.includes('宠物')"));page.keyboard.press('Escape');ck('escape closes modal',page.evaluate("$('modalRoot').hidden"));print('errors',errors,flush=True);assert not errors;b.close()
