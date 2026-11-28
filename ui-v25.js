(()=>{
 const chat=document.querySelector('.chat-card'),title=chat.querySelector('.side-title');const toggle=document.createElement('button');toggle.type='button';toggle.className='dark-btn v25-chat-toggle';title.append(toggle);
 function setChat(collapsed){chat.classList.toggle('v25-chat-collapsed',collapsed);toggle.textContent=collapsed?'展开':'收起';toggle.setAttribute('aria-expanded',String(!collapsed));}let chatTouched=false;setChat(matchMedia('(max-width:700px)').matches);toggle.onclick=()=>{chatTouched=true;setChat(!chat.classList.contains('v25-chat-collapsed'))};
 const a=document.querySelector('.player-card:not(.v18-pet-status) .avatar');a.setAttribute('role','button');a.setAttribute('tabindex','0');a.setAttribute('aria-label','打开人物属性');a.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openPanel('character')}});
 // The previous renderer uses viewport width to choose between absolute-positioned and flowing pet panels.
 // Re-render only the read-only pet base/detail tabs when crossing that threshold; leave forms and other panels intact.
 let mobile=innerWidth<=700;const reflow=()=>{let next=innerWidth<=700;if(next===mobile)return;mobile=next;if(!chatTouched)setChat(next);let c=$('modalCard');if(!$('modalRoot').hidden&&c.classList.contains('v07-card')&&['base','detail'].includes(v07Tab)){v07Panel();$('modalBody').scrollTop=0;}};window.addEventListener('resize',reflow);
})();
