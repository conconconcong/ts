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
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);p=b.new_page(viewport={'width':1280,'height':900});err=[];p.on('pageerror',lambda e:err.append(str(e)));p.set_content(s,wait_until='domcontentloaded',timeout=30000);p.wait_for_timeout(300)
 p.evaluate('startNew();createHero();state.skillLearned=true;state.player.level=20;let v=v17State();v.skills["六脉神剑"]={rank:1,uses:0};v.selected="伏魔刀法";let q=addPet("金钳蟹","pet-flying-cat");q.species="goldcrab";q.skillData=[{name:"水魔爆",kind:"天赋",rank:1},{name:"撕裂",kind:"普通",rank:1}];q.selectedSkill="水魔爆";state.pet=q;state.petActive=true;refreshUI();')
 audit='''()=>{let c=$('modalCard'),r=c.getBoundingClientRect(),x=$('modalClose').getBoundingClientRect(),body=$('modalBody');return {bounds:r.left>=-1&&r.top>=-1&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1,close:x.left>=0&&x.top>=0&&x.right<=innerWidth+1&&x.bottom<=innerHeight+1,bodyOverflow:body.scrollWidth-body.clientWidth,bodyHeight:body.clientHeight,card:[r.width,r.height]}}'''
 issues=[]
 for w,h in [(1280,900),(390,844),(844,390),(320,568)]:
  p.set_viewport_size({'width':w,'height':h});p.wait_for_timeout(180);p.evaluate('closeModal();changeMap("village");refreshUI()');p.wait_for_timeout(300)
  info=p.evaluate('''()=>{let a=$('world').getBoundingClientRect(),q=$('quickbar').getBoundingClientRect();return {ratio:a.width/a.height,overflow:document.documentElement.scrollWidth-innerWidth,bar:q.right<=innerWidth+1&&(!(innerWidth>innerHeight&&innerHeight<=500)||q.bottom<=innerHeight+1),canvas:[a.width,a.height]}}''');print(w,h,'world',info,flush=True);assert abs(info['ratio']-800/520)<.04 and info['overflow']<=1 and info['bar']
  p.screenshot(path=str(root/f'ui-{w}x{h}-world.png'))
  for panel in ['character','inventory','pet','skills','quests','map','system','cheats']:
   p.evaluate('closeModal()');p.locator(f'#quickbar [data-panel="{panel}"]').click();p.wait_for_timeout(110);a=p.evaluate(audit);print(w,h,panel,a,flush=True)
   if not (a['bounds'] and a['close'] and a['bodyOverflow']<=2 and a['bodyHeight']>0):issues.append((w,h,panel,a))
   if panel in ('inventory','pet','skills'):p.screenshot(path=str(root/f'ui-{w}x{h}-{panel}.png'))
   if panel=='pet':
    p.evaluate('v07Action("tab-detail")');p.wait_for_timeout(160);a=p.evaluate(audit);print(w,h,'pet detail',a,flush=True)
    if not(a['bounds'] and a['close'] and a['bodyOverflow']<=2):issues.append((w,h,'pet detail',a))
    p.screenshot(path=str(root/f'ui-{w}x{h}-pet-detail.png'))
    p.evaluate("$('modalBody').scrollTop=$('modalBody').scrollHeight")
    assert p.locator('#modalClose').is_visible();p.locator('#modalClose').click();assert p.evaluate("$('modalRoot').hidden")
  p.evaluate('closeModal();changeMap("forest");startBattle("rabbit")');p.wait_for_timeout(160)
  a=p.evaluate('''()=>{let h=$('battleHud'),buttons=[...h.querySelectorAll('.battle-actions button')],r=h.getBoundingClientRect(),a=$('world').getBoundingClientRect();let pc=document.querySelector('.player-card:not(.v18-pet-status)').getBoundingClientRect(),pet=document.querySelector('.v18-pet-status').getBoundingClientRect();return {statusSeparate:pc.left>=pet.right-1||pet.left>=pc.right-1||pc.bottom<=pet.top||pet.bottom<=pc.top,overflow:h.scrollWidth-h.clientWidth,buttons:buttons.every(x=>{let b=x.getBoundingClientRect();return b.left>=r.left-1&&b.right<=r.right+1&&b.width>20}),ratio:a.width/a.height,canvas:[a.width,a.height]}}''');print(w,h,'battle',a,flush=True);assert a['statusSeparate'] and a['overflow']<=2 and a['buttons'] and abs(a['ratio']-800/520)<.04
  p.screenshot(path=str(root/f'ui-{w}x{h}-battle.png'));p.evaluate('closeBattle();closeModal()')
 # Additional interaction and rotation checks.
 p.set_viewport_size({'width':390,'height':844});p.wait_for_timeout(200);p.evaluate('closeModal();changeMap("village");refreshUI()');p.wait_for_timeout(100)
 def check(name, condition):
  print('EXTRA',name,condition,flush=True);assert condition,name
 # The HUD is pointer-transparent except for avatars. Test actual hit targets.
 p.locator('.v24-mapview .player-card:not(.v18-pet-status) .avatar').click();check('player avatar opens panel',p.evaluate("!$('modalRoot').hidden&&$('modalCard').classList.contains('v19-hero-card')"));p.locator('#modalClose').click()
 p.locator('.v24-mapview .v18-pet-status .avatar').click();check('pet avatar opens panel',p.evaluate("!$('modalRoot').hidden&&$('modalCard').classList.contains('v07-card')"));p.evaluate('v07Action("tab-detail")');p.wait_for_timeout(180)
 p.locator('.v12-slot[data-v07-skill="0"]').click();p.wait_for_timeout(180);check('skill selection by touch',p.evaluate("v07SelectedSkill==='水魔爆'"));check('mobile skill plane flows',p.evaluate("getComputedStyle(document.querySelector('.v12-skill')).display==='grid'&&!document.querySelector('.v07-detail .v24-fixed-wrap>.v12-skill')"));p.locator('.v12-learn-desc').scroll_into_view_if_needed();p.screenshot(path=str(root/'mobile-skill-selected.png'))
 for w,h in [(844,390),(320,568),(1280,900),(390,844)]:
  p.set_viewport_size({'width':w,'height':h});p.wait_for_timeout(220);a=p.evaluate(audit);check('rotate open pet panel '+str(w)+'x'+str(h),a['bounds'] and a['close'] and a['bodyOverflow']<=2 and p.evaluate("v07SelectedSkill==='水魔爆'&&!$('modalRoot').hidden"))
 p.locator('#modalClose').click();p.locator('.v25-chat-toggle').click();check('chat expanded',p.locator('#chatLog').is_visible());p.locator('.v25-chat-toggle').click();check('chat collapsed',not p.locator('#chatLog').is_visible())
 p.evaluate('changeMap("village")');p.wait_for_timeout(200);p.evaluate('window.__lastMove=null;window.__oldMove=moveTo;moveTo=function(x,y){window.__lastMove=[x,y]}');r=p.locator('#world').bounding_box();p.mouse.click(r['x']+r['width']*(800-145+66.5)/800,r['y']+r['height']*(520-12-133*520/p.evaluate('worldWidth()')/2)/520);check('minimap click uses displayed location',p.evaluate('window.__lastMove&&Math.abs(window.__lastMove[0]-worldWidth()/2)<5&&Math.abs(window.__lastMove[1]-260)<5'));p.evaluate('moveTo=window.__oldMove')
 print('ISSUES',issues,'ERRORS',err,flush=True);assert not err;assert not issues
 b.close()
