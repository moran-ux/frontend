import { chromium } from '@playwright/test';
const b = await chromium.launch({executablePath:'/Users/moran/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-arm64/chrome-headless-shell'});
const p = await b.newPage({viewport:{width:1280,height:800}});
const t0=Date.now();
await p.goto('http://localhost:8090/', {waitUntil:'commit'});
const deep = () => p.evaluate(() => { let n=0; const walk=(r)=>{ for(const e of r.querySelectorAll('*')){ n++; if(e.shadowRoot) walk(e.shadowRoot);} }; walk(document); return {n, launch: !!document.getElementById('ha-launch-screen'), bodyText: document.body.innerText.length}; });
for (let i=0;i<10;i++){ await p.waitForTimeout(1500); console.log(Date.now()-t0, JSON.stringify(await deep())); }
await p.screenshot({path:'__spring_canvas__/shot.png'});
await b.close();
