// All card pictures are painted here at run time: block-print landscapes with a cut-out figure.
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const seeded=n=>()=>{n=(n+0x6D2B79F5)|0;let t=Math.imul(n^n>>>15,1|n);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const PAPER='#f6e8c9',INK='#141019';
const P={};const path=i=>P[i]||(P[i]=new Path2D(ICONS[i]));
let grain;function grainTile(){if(grain)return grain;const c=grain=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d'),d=x.createImageData(160,160),R=seeded(9);for(let i=0;i<d.data.length;i+=4){const v=R()<.5?0:255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=R()*17}x.putImageData(d,0,0);return c}
function scallops(x,w,y,h,s,fill,line,off=0){for(let r=0;r*s*.42<h+s;r++){for(let i=-1;i*s<w+s;i++){const cx=i*s+(r%2?s/2:0)+off,cy=y+r*s*.42+s*.5;for(let k=0;k<3;k++){x.beginPath();x.arc(cx,cy,s*(.56-k*.17),Math.PI,0);if(!k){x.fillStyle=fill;x.fill()}x.strokeStyle=line;x.lineWidth=s*.035;x.stroke()}}}}
function ridge(x,w,h,y,a,R,col,step=26){x.beginPath();x.moveTo(0,h);let v=y;for(let i=0;i<=w+step;i+=step){x.lineTo(i,v);v=y+(R()-.5)*a}x.lineTo(w,h);x.fillStyle=col;x.fill()}
function reeds(x,w,y,n,R,col,ht){x.strokeStyle=col;x.lineCap='round';for(let i=0;i<n;i++){const a=R()*w,l=ht*(.5+R()*.6),b=(R()-.5)*l*.5;x.lineWidth=2+R()*2.5;x.beginPath();x.moveTo(a,y);x.quadraticCurveTo(a,y-l*.6,a+b,y-l);x.stroke();if(R()<.4){x.lineWidth=6;x.beginPath();x.moveTo(a+b,y-l);x.lineTo(a+b*1.12,y-l-13);x.stroke()}}}
function figure(x,icon,cx,cy,s,col,glow){x.save();x.translate(cx-s/2,cy-s/2);x.scale(s/512,s/512);const p=path(icon);x.lineJoin='round';
 x.save();x.translate(14,16);x.globalAlpha=.45;x.fillStyle=INK;x.strokeStyle=INK;x.lineWidth=34;x.stroke(p);x.fill(p);x.restore();
 x.strokeStyle=INK;x.lineWidth=30;x.stroke(p);x.fillStyle=INK;x.fill(p);
 const g=x.createLinearGradient(80,30,420,500);g.addColorStop(0,PAPER);g.addColorStop(.5,mix(PAPER,glow,.35));g.addColorStop(1,glow);x.fillStyle=g;x.fill(p);
 x.save();x.clip(p,'evenodd');x.strokeStyle=INK;x.globalAlpha=.2;x.lineWidth=5;for(let i=0;i<26;i++){x.beginPath();x.moveTo(300+i*16,560);x.lineTo(560,200+i*18);x.stroke()}x.restore();x.restore()}
const ART={};
function art(id){if(ART[id])return ART[id];const c=CARDS[id]||id,key=c.id;if(ART[key])return ART[key];const f=FACTIONS[c.f],W=300,H=420,R=seeded(hash(key)),cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
 let[a,b,d]=f.sky;if(!c.unit&&!c.leader){a='#171a35';b='#5b3f7d';d='#e8a9a0'}const flip=R()<.5;if(R()<.35){b=mix(b,'#2b4a7a',.35)}
 for(let i=0;i<9;i++){const t=i/8;x.fillStyle=t<.5?mix(a,b,t*2):mix(b,d,t*2-1);x.beginPath();const y=i*31;x.moveTo(0,y);for(let k=0;k<=W;k+=30)x.lineTo(k,y+Math.sin(k*.02+i+R()*.4)*5);x.lineTo(W,H);x.lineTo(0,H);x.fill()}
 const sx=c.champ?W/2:W*(flip?.3:.7),sy=c.champ?165:95+R()*60,sr=c.champ?112:44+R()*26,sun=c.champ?'#f3b63f':mix(d,PAPER,.55);
 if(c.champ||c.leader){x.save();x.translate(W/2,165);x.fillStyle=mix(b,'#f3b63f',.45);for(let i=0;i<28;i++){x.rotate(Math.PI/14);x.beginPath();x.moveTo(-9,-116);x.lineTo(0,-300);x.lineTo(9,-116);x.fill()}x.restore()}
 x.fillStyle=sun;x.beginPath();x.arc(sx,sy,sr,0,7);x.fill();x.strokeStyle=mix(b,sun,.5);x.lineWidth=2;for(let i=1;i<3;i++){x.beginPath();x.arc(sx,sy,sr+i*7,0,7);x.stroke()}
 for(let i=0;i<4;i++){const cx=R()*W,cy=30+R()*150,w=50+R()*70;x.fillStyle=mix(b,d,.35+R()*.4);x.globalAlpha=.75;x.beginPath();x.ellipse(cx,cy,w,5,0,0,7);x.ellipse(cx+w*.3,cy-7,w*.6,4,0,0,7);x.fill()}x.globalAlpha=1;
 ridge(x,W,H,245,70,R,mix(b,a,.35),34);ridge(x,W,H,275,44,R,mix(b,a,.62),24);
 const r=c.unit?c.r[Math.floor(R()*c.r.length)]:R()*3|0;
 if(r==1)scallops(x,W,298,130,54,mix(a,f.col,.38),mix(d,f.col,.4),R()*30);
 else if(r==2){for(let i=0;i<5;i++)ridge(x,W,H,300+i*24,20,R,mix(mix(a,f.col,.45),a,i/5),40)}
 else{ridge(x,W,H,305,10,R,mix(a,f.col,.42),50);ridge(x,W,H,340,8,R,mix(a,f.col,.25),50);reeds(x,W,345,22,R,mix(a,f.col,.15),70)}
 if(!c.unit&&!c.leader){x.save();x.globalCompositeOperation='screen';const g=x.createRadialGradient(W/2,180,10,W/2,180,170);g.addColorStop(0,'#ffcf8a');g.addColorStop(1,'transparent');x.globalAlpha=.55;x.fillStyle=g;x.fillRect(0,0,W,H);x.restore()}
 const s=c.champ||c.leader?238:206+R()*22;figure(x,c.i,W/2+(c.champ?0:(R()-.5)*14),c.leader?200:182,s,f.col,c.champ||c.leader?'#f3b63f':c.unit?mix(f.col,PAPER,.18):'#f29a7a');
 if(r==1)scallops(x,W,312,90,54,mix(a,f.col,.3),mix(d,f.col,.3),R()*30);else reeds(x,W,H,16,R,INK,110);
 x.fillStyle=x.createPattern(grainTile(),'repeat');x.fillRect(0,0,W,H);
 const v=x.createLinearGradient(0,220,0,H);v.addColorStop(0,'transparent');v.addColorStop(1,'rgba(12,8,16,.85)');x.fillStyle=v;x.fillRect(0,0,W,H);
 return ART[key]=cv.toDataURL('image/jpeg',.88)}
const leaderArt=(f,l)=>{const L=LEADERS[f][l];return art({id:'leader-'+f+l,f,i:L[1],r:[l],leader:true,unit:true})};
const svg=(i,c='')=>`<svg class="i ${c}" viewBox="0 0 512 512" aria-hidden="true"><path d="${ICONS[i]}"/></svg>`;
// Board: six strips of landscape around a river
function paintBoard(cv,rects,tide){const w=cv.width=cv.clientWidth,h=cv.height=cv.clientHeight,x=cv.getContext('2d'),R=seeded(77);if(!w||!h)return;x.fillStyle='#0c2226';x.fillRect(0,0,w,h);
 for(const q of rects){x.save();x.beginPath();x.rect(q.x,q.y,q.w,q.h);x.clip();const up=q.s==0;
  x.translate(q.x,q.y);const W=q.w,H=q.h;
  if(q.r==1){scallops(x,W,-8,H,50,'#14565c','#2f8784',up?0:22);for(let i=0;i<3;i++){const k=W*(.12+i*.36+R()*.1);x.save();x.globalAlpha=.5;figure(x,i%2?'wood-canoe':'small-fishing-sailboat',k,H*.52,H*.62,'#f0b765','#b97a3a');x.restore()}}
  if(q.r==0){x.fillStyle='#8a5a34';x.fillRect(0,0,W,H);for(let i=0;i<4;i++){x.fillStyle=['#7d5030','#724729','#673f25','#5c3821'][i];x.beginPath();x.moveTo(0,H);const y=H*(.2+i*.2);for(let k=0;k<=W+24;k+=24)x.lineTo(k,y+Math.sin(k*.011+i*2.1)*7);x.lineTo(W,H);x.fill()}reeds(x,W,H+4,W/13|0,R,'#3a2417',H*.62);reeds(x,W,H+6,W/30|0,R,'#c79a4c',H*.42)}
  if(q.r==2){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#c9813f');g.addColorStop(1,'#7d7a3a');x.fillStyle=g;x.fillRect(0,0,W,H);for(let i=0;i<4;i++)ridge(x,W,H,H*(.24+i*.2),H*.34,R,['#5f7038','#4c5f31','#3b4f2b','#2d4025'][i],64-i*6);for(let i=0;i<W/70;i++){const s=H*(.22+R()*.2),k=R()*W,y=H*(.55+R()*.4);x.fillStyle='#22331f';for(let j=0;j<3;j++){x.beginPath();x.moveTo(k-s*(.42-j*.1),y-j*s*.36);x.lineTo(k,y-s*.62-j*s*.36);x.lineTo(k+s*(.42-j*.1),y-j*s*.36);x.fill()}}}
  x.fillStyle='rgba(8,18,22,.3)';x.fillRect(0,0,W,H);
  x.restore()}
 x.fillStyle=x.createPattern(grainTile(),'repeat');x.fillRect(0,0,w,h);
 const g=x.createRadialGradient(w/2,h/2,h*.3,w/2,h/2,Math.max(w,h)*.7);g.addColorStop(0,'transparent');g.addColorStop(1,'rgba(4,10,12,.6)');x.fillStyle=g;x.fillRect(0,0,w,h)}
// Title scene
function titleScene(cv,t){const w=cv.width,h=cv.height,x=cv.getContext('2d'),u=Math.min(w,h)/700,P0=w<=h*1.15,hz=h*(P0?.4:.62);
 for(let i=0;i<14;i++){const k=i/13;x.fillStyle=k<.55?mix('#0b1f2c','#1a5560',k/.55):mix('#1a5560','#f0b765',(k-.55)/.45);x.fillRect(0,hz*k-2,w,hz/13+4)}
 const cx=w>h*1.15?w*.67:w*.5,cs=w>h*1.15?Math.min(h*.86,w*.52):w*.8;
 x.fillStyle='#f6d592';x.beginPath();x.arc(cx,hz-cs*.26,cs*.44,0,7);x.fill();x.strokeStyle='#f6d59266';x.lineWidth=3*u;for(let i=1;i<5;i++){x.beginPath();x.arc(cx,hz-cs*.26,cs*(.44+i*.035)+Math.sin(t/900+i)*3,0,7);x.stroke()}
 const R=seeded(4);x.fillStyle='#1a5560';for(let i=0;i<9;i++){const a=((R()*w*1.3+t*.006*(1+i%3))%(w*1.3))-w*.15,b=h*(.08+R()*.36),l=(70+R()*120)*u;x.globalAlpha=.55;x.beginPath();x.ellipse(a,b,l,6*u,0,0,7);x.ellipse(a+l*.3,b-9*u,l*.6,5*u,0,0,7);x.fill()}x.globalAlpha=1;
 x.save();x.translate(0,0);x.beginPath();const r2=seeded(12);x.moveTo(0,hz+9);for(let i=0;i<=w+60;i+=60)x.lineTo(i,hz-(20+r2()*70)*u);x.lineTo(w,hz+9);x.fillStyle='#134650';x.fill();x.restore();
 x.save();x.translate(cx,hz+cs*.02+Math.sin(t/1800)*5*u);x.rotate(-.13+Math.sin(t/2600)*.012);figure(x,'queen-crown',0,-cs*.17,cs*.74,'#e8622c','#e8622c');x.restore();
 const L=6;for(let l=0;l<L;l++){const s=(50+l*26)*u,y=hz-8*u+l*l*8.5*u+l*20*u,o=Math.sin(t/1400+l*1.3)*14*u+(l%2?1:-1)*(t*.004%s);scallops(x,w,y,l==L-1?h-y:s*.7,s,['#176069','#145661','#114a56','#0e3e4a','#0b323e','#092833'][l],['#4aa39a','#378c88','#2b7675','#216365','#1a5156','#143f47'][l],o);
  if(l==1||l==3||l==4){const q=[0,.12,0,.86,.4][l],bx=P0?-999:w*.5+w*[0,.34,0,.08,.36][l]+Math.sin(t/9000+l)*w*.06,lo=P0?0:w*.44,by=y+Math.sin(t/900+l)*6*u,bs=(90+l*34)*u;figure(x,l==3?'small-fishing-sailboat':'wood-canoe',bx,by-bs*.12,bs,'#f0b765','#d9893f');
   const g=x.createRadialGradient(bx,by-bs*.3,2,bx,by-bs*.3,bs*.8);g.addColorStop(0,'#ffcf7acc');g.addColorStop(1,'#ffcf7a00');x.globalCompositeOperation='screen';x.fillStyle=g;x.fillRect(bx-bs,by-bs*1.2,bs*2,bs*2);x.globalCompositeOperation='source-over'}}
 for(let i=0;i<26;i++){const a=(i*97.3%100)/100*w+Math.sin(t/1700+i)*30*u,b=h-((t*.012*(1+i%4*.3)+i*61)%(h*.8));x.fillStyle='#ffd58a';x.globalAlpha=.25+.5*Math.abs(Math.sin(t/600+i));x.beginPath();x.arc(a,b,(1.5+i%3)*u,0,7);x.fill()}x.globalAlpha=1}
