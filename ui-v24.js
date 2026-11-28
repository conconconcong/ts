/* UI only. Keep the actual canvas element and all existing listeners. */
(()=>{
 const stage=document.querySelector('.world-stage'),map=document.createElement('div');map.className='v24-mapview';stage.prepend(map);
 for(const el of [document.getElementById('world'),document.getElementById('worldHint'),document.getElementById('toast'),...stage.querySelectorAll('.player-card'),document.getElementById('battleWin')])if(el)map.append(el);
 // The old fixed layouts use absolute positioning in native bitmap pixels. Fit the entire coordinate plane rather than clip its right edge.
 const card=document.getElementById('modalCard'),body=document.getElementById('modalBody');let queued=false;
 function fit(){queued=false;if(document.getElementById('modalRoot').hidden)return;
  for(const p of body.querySelectorAll('.v10-original,.v11-perceive,.v12-skill')){
   if(innerWidth<=700&&p.matches('.v07-detail .v12-skill'))continue;
   let wrap=p.parentElement;if(!wrap.classList.contains('v24-fixed-wrap')){wrap=document.createElement('div');wrap.className='v24-fixed-wrap';p.before(wrap);wrap.append(p);}
   const w=p.offsetWidth,h=p.offsetHeight;if(!w||!h)continue;const parent=wrap.parentElement;const cs=getComputedStyle(parent);const available=parent.clientWidth-parseFloat(cs.paddingLeft||0)-parseFloat(cs.paddingRight||0);const scale=Math.min(1,Math.max(1,available)/w);wrap.style.width=Math.floor(w*scale)+'px';wrap.style.height=Math.ceil(h*scale)+'px';p.style.transform=`scale(${scale})`;
  }
 }
 function schedule(){if(!queued){queued=true;requestAnimationFrame(fit)}}
 new MutationObserver(schedule).observe(body,{childList:true,subtree:true});new MutationObserver(schedule).observe(card,{attributes:true,attributeFilter:['class']});new MutationObserver(schedule).observe(document.getElementById('modalRoot'),{attributes:true,attributeFilter:['hidden']});if(window.ResizeObserver)new ResizeObserver(schedule).observe(body);window.addEventListener('resize',schedule);if(window.visualViewport)window.visualViewport.addEventListener('resize',schedule);
 // A panel opened on desktop can remain open during device rotation; don't rebuild it or discard edits.
 document.getElementById('modalClose').setAttribute('aria-label','关闭窗口');
 document.querySelectorAll('.quick-item').forEach(b=>{if(!b.getAttribute('aria-label'))b.setAttribute('aria-label',b.textContent.trim());});
 // Fit the landscape game area to the measured chrome, including wrapped toolbars.
 const chrome=[document.querySelector('.topbar'),document.querySelector('.world-head'),document.getElementById('quickbar')];
 function layout(){if(!matchMedia('(orientation:landscape) and (max-height:500px)').matches)return;const vh=Math.min(innerHeight,window.visualViewport?.height||innerHeight);let used=chrome.reduce((n,e)=>{const cs=getComputedStyle(e);return n+e.getBoundingClientRect().height+parseFloat(cs.marginTop||0)+parseFloat(cs.marginBottom||0)},0)+3;const v=Math.max(100,Math.floor(vh-used));document.documentElement.style.setProperty('--v24-landstage',v+'px');}
 if(window.ResizeObserver){const ro=new ResizeObserver(layout);chrome.forEach(e=>ro.observe(e));}window.addEventListener('resize',layout);window.visualViewport?.addEventListener('resize',layout);layout();schedule();
})();
