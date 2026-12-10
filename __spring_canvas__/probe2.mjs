import { chromium } from "../node_modules/.pnpm/playwright@1.65.2/node_modules/playwright/index.mjs";
const b = await chromium.launch({executablePath: process.env.HOME+"/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-arm64/chrome-headless-shell"});
const p = await b.newPage({viewport:{width:1280,height:800}});
p.on("pageerror", e => console.log("PE:", String(e.stack||e).slice(0,600)));
const t0=Date.now();
await p.goto("http://localhost:8090/", {waitUntil:"load"});
console.log("LOAD", Date.now()-t0);
for (let i=0;i<40;i++){
  const r = await p.evaluate(()=>{const m=document.querySelector("ha-demo")?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot; return m ? (m.querySelector("ha-sidebar")?1:0)+(m.querySelector("partial-panel-resolver")?2:0):-1;});
  if(r>=3){console.log("READY", Date.now()-t0); break;}
  await p.waitForTimeout(500);
}
await p.waitForTimeout(1500);
await p.screenshot({path:"__spring_canvas__/s.png"});
await b.close();
