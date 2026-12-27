// Tiny MQTT-over-WebSocket client. Talks to free public relays; all are used at once, so one being blocked or down does not end a match.
const RELAYS=(globalThis.DC_RELAYS)||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://public.cloud.shiftr.io/mqtt|public|public'];
class Relay{constructor(addr,topic,onmsg,onstate){const[url,user,pass]=addr.split('|');Object.assign(this,{url,user,pass,topic,onmsg,onstate,up:false,buf:new Uint8Array(0)});this.open()}
 str(s){const b=new TextEncoder().encode(s);return[b.length>>8,b.length&255,...b]}
 pkt(h,b){const l=[];let n=b.length;do{let x=n%128;n=n>>7;l.push(n?x|128:x)}while(n);const o=new Uint8Array(1+l.length+b.length);o[0]=h;o.set(l,1);o.set(b,1+l.length);if(this.ws.readyState==1)this.ws.send(o)}
 open(){if(this.dead)return;try{this.ws=new WebSocket(this.url,'mqtt')}catch(e){return}const w=this.ws;w.binaryType='arraybuffer';this.buf=new Uint8Array(0);
  w.onopen=()=>this.pkt(0x10,[...this.str('MQTT'),4,this.user?0xC2:2,0,40,...this.str('dc'+Math.random().toString(36).slice(2,14)),...(this.user?[...this.str(this.user),...this.str(this.pass)]:[])]);
  w.onmessage=e=>this.feed(new Uint8Array(e.data));w.onclose=()=>{this.up=false;clearInterval(this.pi);this.onstate();if(!this.dead)setTimeout(()=>this.open(),2500)};w.onerror=()=>{}}
 feed(d){const b=new Uint8Array(this.buf.length+d.length);b.set(this.buf);b.set(d,this.buf.length);let o=0;
  while(o<b.length){let n=0,m=1,i=o+1,x;do{if(i>=b.length){this.buf=b.slice(o);return}x=b[i++];n+=(x&127)*m;m*=128}while(x&128);if(i+n>b.length){this.buf=b.slice(o);return}
   const t=b[o]>>4,p=b.subarray(i,i+n);if(t==2&&p[1]==0)this.pkt(0x82,[0,1,...this.str(this.topic),0]);
   if(t==9){this.up=true;this.pi=setInterval(()=>this.pkt(0xC0,[]),20000);this.onstate()}
   if(t==3){const l=p[0]*256+p[1];try{this.onmsg(JSON.parse(new TextDecoder().decode(p.subarray(2+l))))}catch(e){}}
   o=i+n}this.buf=new Uint8Array(0)}
 send(s){if(this.up)this.pkt(0x30,[...this.str(this.topic),...new TextEncoder().encode(s)])}
 close(){this.dead=true;clearInterval(this.pi);try{this.ws.close()}catch(e){}}}
class Room{constructor(code,me,on){this.me=me;this.seen=new Set();this.on=on;this.relays=RELAYS.map(u=>new Relay(u,'drowned-crown/v5/'+code,m=>this.got(m),()=>on.state&&on.state(this.up)))}
 get up(){return this.relays.some(r=>r.up)}
 got(m){if(!m||typeof m!='object'||m.from==this.me||typeof m.id!='string'||this.seen.has(m.id))return;this.seen.add(m.id);if(this.seen.size>800)this.seen=new Set([...this.seen].slice(-300));this.on.msg(m)}
 send(k,d){const s=JSON.stringify({...d,k,from:this.me,id:Math.random().toString(36).slice(2,12)});this.relays.forEach(r=>r.send(s))}
 close(){this.relays.forEach(r=>r.close())}}
