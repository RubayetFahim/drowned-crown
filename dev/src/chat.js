/* ---------- chat between the two players ---------- */
const QUICK=['Good luck!','Well played','Hmm, thinking...','Ouch!','Are you sure?','One more round!'];let CH={open:false,unread:0};
const cleanT=s=>String(s??'').replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,' ').replace(/\s+/g,' ').trim().slice(0,200);
function chatDraw(){const N=NET,l=N&&N.chat||[],nm=N&&N.names?N.names[N.host?1:0]:'';$('#chh').textContent=N?`Chat with ${nm}`:'Chat';$('#chl').innerHTML=l.map(m=>`<li class="${m.me?'me':''}"><span>${esc(m.t)}</span></li>`).join('')||`<li class="em">${N?'Say hello. Messages go through a public relay, so keep private details out.':'Chat works when you play a friend online.'}</li>`;$('#chl').scrollTop=1e9;for(const e of document.querySelectorAll('#chat input,#chat .qk button,#chs'))e.disabled=!N;chatBadge()}
function chatBadge(){for(const e of document.querySelectorAll('.cbd')){e.textContent=CH.unread>9?'9+':CH.unread;e.style.display=CH.unread?'':'none'}}
function chatOpen(v=!CH.open){CH.open=v;if(v)CH.unread=0;$('#chat').classList.toggle('on',v);if(v){chatDraw();if(NET&&matchMedia('(pointer:fine)').matches)$('#chi').focus()}else chatBadge()}
function chatSend(t){const N=NET;t=cleanT(t);if(!N||!N.gid||!t)return;const now=Date.now();if(now-(CH.last||0)<350)return;CH.last=now;const i=N.chat.filter(m=>m.me).length;N.chat.push({me:1,t});N.room.send('chat',{i,t});SFX.say();if(!CH.open)bubble(1,t);chatDraw();saveNet()}
// each message has a number; the heartbeat says how many arrived, and anything missed is sent again
function chatGot(N,m){const n=N.chat.filter(x=>!x.me).length;if(m.i!==n)return;const t=cleanT(m.t);if(!t)return;N.chat.push({t});if(N.chat.length>400){}SFX.say();if(!CH.open){CH.unread++;bubble(0,t)}if(document.hidden)document.title='New message';chatDraw();saveNet()}
function chatHeard(N,cr){if(typeof cr!='number')return;N.chat.filter(m=>m.me).slice(cr,cr+5).forEach((m,j)=>N.room.send('chat',{i:cr+j,t:m.t}))}
$('#talk').onclick=()=>chatOpen();$('#chx').onclick=()=>chatOpen(false);$('#chf').onsubmit=e=>{e.preventDefault();chatSend($('#chi').value);$('#chi').value=''};
$('#chq').innerHTML=QUICK.map(q=>`<button type="button">${q}</button>`).join('');$('#chq').onclick=e=>{if(e.target.tagName=='BUTTON')chatSend(e.target.textContent)};
document.addEventListener('click',e=>{if(e.target.closest('[data-chat]'))chatOpen(true)});$('#chat').addEventListener('keydown',e=>{e.stopPropagation();if(e.key=='Escape')chatOpen(false)});
if(window.visualViewport)visualViewport.addEventListener('resize',()=>{$('#chat').style.setProperty('--kb',Math.max(0,innerHeight-visualViewport.height-visualViewport.offsetTop)+'px')});
chatBadge();
