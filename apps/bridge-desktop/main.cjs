const { app, BrowserWindow, Tray, Menu, nativeImage, safeStorage, utilityProcess } = require("electron");
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { URL } = require("node:url");

const PORT = 47821;
const ALLOWED = new Set(["https://live-link-v4.vercel.app", "https://live-link-v4-ko-7c7c.vercel.app", "http://localhost:5173", "http://127.0.0.1:5173"]);
let tray, worker, state = { running:false, tikfinity:"offline", backend:"offline", events:0, gifts:0, lastEvent:null, message:"ยังไม่ได้เชื่อมต่อ" };
let quitting = false;
const configPath = () => path.join(app.getPath("userData"), "bridge-token.bin");
function saveToken(token) {
  if (!safeStorage.isEncryptionAvailable()) throw new Error("ระบบจัดเก็บ Token อย่างปลอดภัยยังไม่พร้อม");
  fs.writeFileSync(configPath(), safeStorage.encryptString(token), { mode:0o600 });
}
function loadToken() {
  try { return safeStorage.decryptString(fs.readFileSync(configPath())); } catch { return ""; }
}
function startWorker(token) {
  if (worker) worker.kill();
  state = { ...state, running:true, tikfinity:"connecting", backend:"connecting", message:"กำลังเริ่ม Bridge" };
  const current = utilityProcess.fork(path.join(__dirname, "worker.cjs"), [], { serviceName:"LIVE LINK Bridge" });
  worker = current;
  // A replaced worker exits after its successor starts; ignore anything it still reports.
  current.on("message", msg => {
    if (worker !== current) return;
    if (msg?.type === "status") state = { ...state, ...msg.value };
    if (msg?.type === "event") { state.events++; if (msg.value?.event_type === "gift") state.gifts += Number(msg.value.payload?.count || 1); state.lastEvent = msg.value; }
  });
  current.on("exit", () => { if (worker !== current) return; worker = null; state = { ...state, running:false, tikfinity:"offline", backend:"offline", message:"Bridge หยุดทำงาน" }; });
  current.postMessage({ type:"start", token, apiBase:"https://rljvemtnnzbplsnprlqy.supabase.co/functions/v1/api/api/v1/bridge", tikfinityUrl:"ws://127.0.0.1:21213/" });
}
function stopWorker() {
  if (worker) { worker.kill(); worker = null; }
  state = { ...state, running:false, tikfinity:"offline", backend:"offline", message:"หยุดการเชื่อมต่อแล้ว" };
}
function respond(res, status, data, origin) {
  res.writeHead(status, { "content-type":"application/json", "cache-control":"no-store", "access-control-allow-origin":origin || "null", "vary":"Origin" });
  res.end(JSON.stringify(data));
}
function server() {
  http.createServer((req,res) => {
    const origin = req.headers.origin || "";
    const host = req.headers.host || "";
    if (!["127.0.0.1:"+PORT, "localhost:"+PORT].includes(host)) return respond(res,403,{error:"host_not_allowed"},origin);
    if (req.method === "OPTIONS") {
      if (!ALLOWED.has(origin)) return respond(res,403,{error:"origin_not_allowed"},origin);
      res.writeHead(204,{"access-control-allow-origin":origin,"access-control-allow-methods":"GET,POST,OPTIONS","access-control-allow-headers":"content-type","access-control-max-age":"300","vary":"Origin"}); return res.end();
    }
    if (!ALLOWED.has(origin)) return respond(res,403,{error:"origin_not_allowed"},origin);
    const url = new URL(req.url,"http://127.0.0.1");
    if (req.method === "GET" && url.pathname === "/status") return respond(res,200,state,origin);
    if (req.method === "POST" && ["/connect","/disconnect"].includes(url.pathname)) {
      let raw=""; req.on("data",chunk=>{ raw+=chunk; if(raw.length>4096) req.destroy(); });
      req.on("end",()=>{
        if(url.pathname === "/disconnect"){ stopWorker(); return respond(res,200,{ok:true,...state},origin); }
        let body={}; try{body=JSON.parse(raw||"{}")}catch{return respond(res,400,{error:"invalid_json"},origin)}
        const token=String(body.token||"");
        if(!/^[0-9a-f]{64}$/i.test(token)) return respond(res,400,{error:"invalid_bridge_token"},origin);
        try{saveToken(token);startWorker(token);return respond(res,200,{ok:true,...state},origin)}catch(e){return respond(res,500,{error:e.message},origin)}
      }); return;
    }
    respond(res,404,{error:"not_found"},origin);
  }).listen(PORT,"127.0.0.1");
}
app.whenReady().then(() => {
  server();
  const icon = nativeImage.createFromDataURL("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/p6sAAAAASUVORK5CYII=");
  tray = new Tray(icon);
  tray.setToolTip("LIVE LINK Bridge");
  tray.setContextMenu(Menu.buildFromTemplate([{label:"สถานะ: ทำงานเบื้องหลัง",enabled:false},{type:"separator"},{label:"หยุด Bridge",click:stopWorker},{label:"ออกจากโปรแกรม",click:()=>{quitting=true;stopWorker();app.quit();}}]));
  const saved=loadToken(); if(saved) startWorker(saved);
  app.on("activate",()=>{});
});
app.on("before-quit",()=>{quitting=true;stopWorker();});
app.on("window-all-closed",()=>{ if(!quitting) app.quit(); });
