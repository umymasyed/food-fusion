import { spawn } from "node:child_process";
import assert from "node:assert/strict";
const child = spawn(process.execPath, ["dist/main.js"], { env: {...process.env, API_PORT: "4100"}, stdio: "inherit" });
const base = "http://127.0.0.1:4100/v1/health";
try {
  let live;
  for (let i=0; i<50; i++) {
    live = await fetch(base+"/live").catch(()=>null);
    if (live?.ok) break;
    if (child.exitCode !== null) break;
    await new Promise(r=>setTimeout(r,100));
  }
  assert.equal(live?.status,200);
  assert.equal((await live.json()).status,"ok");
  const ready = await fetch(base+"/ready");
  assert.equal(ready.status, process.env.DATABASE_URL ? 200 : 503);
  console.log("API liveness and readiness checks passed");
} finally { child.kill("SIGTERM"); }
