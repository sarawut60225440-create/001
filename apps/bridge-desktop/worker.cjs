const WebSocket = require("ws");
const fs = require("node:fs/promises");
const path = require("node:path");
const os = require("node:os");
let socket, timer, heartbeatTimer, flushing=false, queue=[];
let config={};
const send=(type,value)=>process.parentPort?.postMessage({type,value});
function normalize(message){
  if(!message||typeof message!=="object"||typeof message.event!=="string") return null;
  const name=message.event.toLowerCase(), d=message.data&&typeof message.data==="object"?message.data:{};
  const type={gift:"gift",like:"like",follow:"follow",share:"share",chat:"comment",subscribe:"subscribe"}[name];
  if(!type)return null;
  const giftType=Number(d.giftDetails?.giftType??d.gift?.type??d.giftType??0),repeatEnd=d.repeatEnd===true||d.repeatEnd===1||d.repeatEnd==="1";
  if(type==="gift"&&giftType===1&&!repeatEnd)return null;
  const user=d.user||{}, count=Math.max(1,Math.min(1000000,Number.parseInt(type==="gift"?(d.repeatCount??d.count??1):type==="like"?(d.likeCount??d.count??1):1,10)||1));
  const id=String(d.common?.msgId??d.msgId??d.eventId??"");
  const group=String(d.groupId??"");
  const payload={count,source_event:name};
  if(type==="gift")Object.assign(payload,{gift_id:d.giftId??d.gift?.id??d.giftDetails?.giftId??null,gift_name:d.giftName??d.gift?.name??d.giftDetails?.giftName??null,diamond_count:d.gift?.diamondCount??d.diamondCount??null,repeat_count:count,gift_type:giftType||null,repeat_end:repeatEnd});
  if(type==="like")payload.like_count=count;
  if(type==="comment"&&d.comment)payload.comment=String(d.comment);
  return {event_type:type,dedupe_key:id?"tikfinity:"+name+":"+id:group?"tikfinity:"+name+":group:"+group:"tikfinity:"+name+":"+Date.now()+":"+Math.random(),provider_event_id:id||null,actor_id:user.userId??user.id??d.userId??null,actor_name:user.nickname??user.uniqueId??d.nickname??null,occurred_at:new Date().toISOString(),payload};
}
async function post(pathname,body){
  const r=await fetch(config.apiBase+pathname,{method:"POST",headers:{"content-type":"application/json","x-live-link-bridge-token":config.token},body:JSON.stringify(body)});
  const data=await r.json().catch(()=>({})); if(!r.ok)throw Error(data.error||"HTTP "+r.status);return data;
}
async function flush(){
  if(flushing||!queue.length)return; flushing=true;
  try{const batch=queue.slice(0,40);await post("/events",{events:batch});queue=queue.slice(batch.length);await fs.writeFile(config.spool,JSON.stringify(queue));send("status",{backend:"connected",message:"เชื่อมต่อระบบ LIVE LINK แล้ว"});}
  catch(e){send("status",{backend:"offline",message:"รอส่งข้อมูลอีกครั้ง: "+e.message});}
  finally{flushing=false;}
}
function connect(){
  socket=new WebSocket(config.tikfinityUrl,{handshakeTimeout:5000,maxPayload:262144});
  socket.on("open",()=>{send("status",{tikfinity:"connected",backend:"connecting",message:"เชื่อมต่อ TikFinity แล้ว"});post("/heartbeat",{}).catch(()=>{});});
  socket.on("message",async raw=>{try{const ev=normalize(JSON.parse(raw.toString()));if(!ev)return;queue.push(ev);await fs.writeFile(config.spool,JSON.stringify(queue));send("event",ev);void flush();}catch{}});
  socket.on("close",()=>{send("status",{tikfinity:"offline",message:"TikFinity หลุด กำลังเชื่อมใหม่"});if(timer)clearTimeout(timer);timer=setTimeout(connect,3000);});
  socket.on("error",()=>send("status",{tikfinity:"offline",message:"ยังเชื่อม TikFinity ไม่ได้"}));
}
process.parentPort.on("message",async ({data})=>{
  if(data?.type!=="start")return;
  config={...data,spool:path.join(os.homedir(),".livelink","pending-events.json")};
  await fs.mkdir(path.dirname(config.spool),{recursive:true});
  try{queue=JSON.parse(await fs.readFile(config.spool,"utf8"))}catch{queue=[]}
  connect();heartbeatTimer=setInterval(()=>{if(socket?.readyState===WebSocket.OPEN)post("/heartbeat",{}).then(()=>send("status",{backend:"connected"})).catch(()=>send("status",{backend:"offline"}));},20000);
  setInterval(()=>void flush(),1000);
});
process.on("exit",()=>{clearTimeout(timer);clearInterval(heartbeatTimer);try{socket?.close()}catch{}});
