/* V0.35 original embedded SWF MP3 audio, synchronized to original Role StartSound tags. */
(function installAudio(){
'use strict';
const dir='./assets/fx35-audio/',key='tianshu-fx35-sound';
let index=null,context=null,enabled=true,button=null,lastBattle=null;
try{enabled=localStorage.getItem(key)!=='off';}catch{}
const decoded=new Map(),plays=new WeakMap(),active=new Set(),pendingIds=new Set();
const ready=fetch(dir+'index.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('audio not installed');return r.json();}).then(data=>{if(data.version!==35||!data.clips||!data.atlases)throw Error('invalid sound index');index=data;if(context)for(const id of pendingIds)preload(id);return true;}).catch(()=>false);
const finite=(v,f=0)=>Number.isFinite(v)?v:f;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function trim(event,duration){
 const rate=Math.max(1,finite(event.rate,44100));
 const delay=Math.max(0,finite(event.seekSamples))/rate;
 const length=Math.max(0,finite(event.samples))/rate;
 const start=clamp(finite(event.inPoint)/44100,0,length);
 const end=clamp(event.outPoint===undefined?length:finite(event.outPoint)/44100,start,length);
 const offset=clamp(delay+start,0,duration),seconds=Math.max(0,Math.min(end-start,duration-offset));
 return {offset,seconds,start,end};
}
function load(clip){
 if(!context||!index?.clips[clip]||!enabled)return null;
 if(decoded.has(clip)){const r=decoded.get(clip);decoded.delete(clip);decoded.set(clip,r);return r;}
 const rec={buffer:null,failed:false};
 decoded.set(clip,rec);while(decoded.size>24)decoded.delete(decoded.keys().next().value);
 fetch(dir+index.clips[clip].src,{cache:'force-cache'}).then(r=>{if(!r.ok)throw Error('clip unavailable');return r.arrayBuffer();}).then(buf=>context.decodeAudioData(buf)).then(buf=>rec.buffer=buf).catch(()=>rec.failed=true);
 return rec;
}
function preload(id){
 if(!id)return;
 pendingIds.add(id);if(pendingIds.size>12)pendingIds.delete(pendingIds.values().next().value);
 if(!context||!index||!enabled)return;
 for(const ev of index.atlases[id]?.events||[])if(!ev.stop)load(ev.clip);
}
function stop(){for(const src of active){try{src.stop();}catch{}}active.clear();lastBattle=null;}
function setEnabled(v){
 enabled=!!v;try{localStorage.setItem(key,enabled?'on':'off');}catch{}
 if(button){button.textContent='音效：'+(enabled?'开':'关');button.setAttribute('aria-pressed',String(enabled));}
 if(!enabled)stop();else unlock();
}
function unlock(){
 if(!enabled)return;
 if(!context){const AudioCtor=window.AudioContext||window.webkitAudioContext;if(!AudioCtor)return;try{context=new AudioCtor();}catch{return;}}
 if(context.state==='suspended')context.resume().catch(()=>{});
 for(const id of pendingIds)preload(id);
}
function play(event,buffer,evState){
 if(!context||context.state!=='running'||!enabled)return false;
 const t=trim(event,buffer.duration);if(t.seconds<=0.015)return false;
 const src=context.createBufferSource(),gain=context.createGain();src.buffer=buffer;
 // The original stereo envelope levels are averaged for mobile playback. Source MP3 bytes are unchanged.
 const start=context.currentTime+.006;
 const envelope=Array.isArray(event.envelope)?event.envelope:[];
 const level=entry=>clamp((finite(entry?.[1],32768)+finite(entry?.[2],32768))/65536,0,1)*.52;
 let initial=.52;
 for(let i=0;i<envelope.length;i++){
  const item=envelope[i],next=envelope[i+1],at=item[0]/44100;
  if(at<=t.start){initial=level(item);if(next&&next[0]/44100>t.start){const q=(t.start-at)/(next[0]/44100-at);initial+=q*(level(next)-initial);}}
 }
 gain.gain.setValueAtTime(initial,start);
 for(const e of envelope){const at=e[0]/44100-t.start;if(at>0&&at<t.seconds)gain.gain.linearRampToValueAtTime(level(e),start+at);}
 src.connect(gain);gain.connect(context.destination);
 active.add(src);evState.sources.set(event.clip,src);
 src.onended=()=>{active.delete(src);if(evState.sources.get(event.clip)===src)evState.sources.delete(event.clip);try{src.disconnect();gain.disconnect();}catch{}};
 try{src.start(start,t.offset,t.seconds);return true;}catch{active.delete(src);try{src.disconnect();gain.disconnect();}catch{}return false;}
}
function tick(ev,b,local){
 if(!ev?.v33Original||!Number.isFinite(local)||local<0)return;
 if(lastBattle!==b){stop();lastBattle=b;}
 if(!enabled||!index||!context)return;
 const timeline=index.atlases[ev.v33Original];if(!timeline?.events.length)return;
 let st=plays.get(ev);if(!st){st={done:new Set(),sources:new Map()};plays.set(ev,st);preload(ev.v33Original);}
 const t=local-180;
 for(let i=0;i<timeline.events.length;i++){
  const e=timeline.events[i],lag=t-e.atMs;
  if(lag<0||st.done.has(i))continue;
  if(lag>220){st.done.add(i);continue;}
  if(e.stop){const src=st.sources.get(e.clip);try{src?.stop();}catch{}st.done.add(i);continue;}
  if(e.noMultiple&&st.sources.has(e.clip)){st.done.add(i);continue;}
  const rec=load(e.clip);
  if(rec?.failed){st.done.add(i);continue;}
  if(rec?.buffer&&context.state==='running'){play(e,rec.buffer,st);st.done.add(i);}
 }
}
function attach(){
 const music=document.getElementById('audioToggle');if(!music||!music.parentNode)return;
 button=document.createElement('button');button.type='button';button.className=music.className;button.id='fx35Sound';button.textContent='音效：'+(enabled?'开':'关');button.setAttribute('aria-pressed',String(enabled));button.onclick=()=>setEnabled(!enabled);music.after(button);
}
attach();
document.addEventListener('pointerdown',unlock,{passive:true,capture:true});document.addEventListener('touchend',unlock,{passive:true,capture:true});document.addEventListener('keydown',unlock,{capture:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
window.V35_SOUND={version:'0.35',ready,preload,tick,stop,trim,setEnabled,status:()=>({ready:!!index,enabled,atlases:Object.keys(index?.atlases||{}).length,clips:Object.keys(index?.clips||{}).length})};
})();
