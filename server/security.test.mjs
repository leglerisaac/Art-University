import {test} from "node:test";
import assert from "node:assert/strict";
import {createApi} from "./api.mjs";
import {validateSubmission,limiter,MiB} from "./policy.mjs";
const sample=()=>({courseId:"ART 201",assignmentId:"ART-201-w1-practice",files:[{name:"drawing.jpg",type:"image/jpeg",size:MiB}]});
test("valid metadata",()=>assert.equal(validateSubmission(sample()).declaredBytes,MiB));
test("unknown assignment, mismatched course, injected identity",()=>{
  for(const patch of [{assignmentId:"ART-202-w1-practice"},{assignmentId:"ART-201-w13-practice"},{uid:"someone-else"},{courseId:"ART 999"}])assert.throws(()=>validateSubmission({...sample(),...patch}));
});
test("reject traversal, unsupported types, mismatched extensions",()=>{
  for(const f of [{name:"../drawing.jpg"},{name:"foo\\drawing.jpg"},{name:"drawing.svg",type:"image/svg+xml"},{name:"drawing.pdf",type:"image/jpeg"},{name:"a..b.jpg"}])assert.throws(()=>validateSubmission({...sample(),files:[{...sample().files[0],...f}]}));
});
test("file count, individual size, combined size and integer limits",()=>{
  for(const sizes of [[],[0],[-1],[1.5],[25*MiB+1],[25*MiB,25*MiB,25*MiB,1],Array(6).fill(1)])assert.throws(()=>validateSubmission({...sample(),files:sizes.map(size=>({...sample().files[0],size}))}));
  assert.equal(validateSubmission({...sample(),files:Array(3).fill({...sample().files[0],size:25*MiB})}).declaredBytes,75*MiB);
});
test("rate limiter resets and bounds keys",()=>{
  let now=0;const allow=limiter({limit:2,windowMs:100,maxKeys:2,now:()=>now});
  assert.equal(allow("a"),true);assert.equal(allow("a"),true);assert.equal(allow("a"),false);assert.equal(allow("b"),true);assert.equal(allow("c"),false);now=101;assert.equal(allow("c"),true);
});
const token="valid.firebase.test-token-123456",auth={Authorization:"Bearer "+token};
test("HTTP security contract",async t=>{
  const server=createApi({verify:async value=>{if(value!==token)throw Error("invalid");return {uid:"student-a"}},ipLimit:100,userLimit:100});
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));t.after(()=>new Promise(resolve=>server.close(resolve)));
  const base="http://127.0.0.1:"+server.address().port;
  const req=(path,opts)=>fetch(base+path,opts);
  const post=(payload,headers={})=>req("/v1/submissions/preflight",{method:"POST",headers:{...auth,"Content-Type":"application/json",...headers},body:JSON.stringify(payload)});
  assert.equal((await req("/health")).status,200);
  assert.equal((await req("/v1/session")).status,401);
  assert.equal((await req("/v1/session",{headers:{Authorization:"Bearer invalid.firebase.token123"}})).status,401);
  assert.equal((await req("/v1/session",{headers:{...auth,Origin:"https://evil.example"}})).status,403);
  const session=await req("/v1/session",{headers:{...auth,Origin:"https://leglerisaac.github.io"}});
  assert.equal(session.headers.get("access-control-allow-origin"),"https://leglerisaac.github.io");assert.equal((await session.json()).uid,"student-a");
  const preflight=await req("/v1/submissions/preflight",{method:"OPTIONS",headers:{Origin:"https://leglerisaac.github.io","Access-Control-Request-Method":"POST"}});
  assert.equal(preflight.status,204);
  const ok=await post(sample());assert.equal(ok.status,200);assert.equal((await ok.json()).uploadsEnabled,false);
  assert.equal((await post({...sample(),uid:"student-b"})).status,400);
  assert.equal((await post({...sample(),files:[{...sample().files[0],size:26*MiB}]})).status,413);
  assert.equal((await post({large:"a".repeat(17000)})).status,413);
  assert.equal((await post(sample(),{"Content-Type":"text/plain"})).status,415);
  assert.equal((await req("/v1/submissions/preflight",{method:"POST",headers:{...auth,"Content-Type":"application/json"},body:"{"})).status,400);
  assert.equal((await req("/v1/upload",{method:"POST",headers:auth})).status,404);
  assert.equal((await req("/v1/upload-policy",{headers:auth})).status,200);
});
test("HTTP per-user throttling",async t=>{
  const server=createApi({verify:async()=>({uid:"a"}),ipLimit:100,userLimit:1});await new Promise(r=>server.listen(0,"127.0.0.1",r));t.after(()=>new Promise(r=>server.close(r)));
  const u="http://127.0.0.1:"+server.address().port+"/v1/session";
  assert.equal((await fetch(u,{headers:auth})).status,200);assert.equal((await fetch(u,{headers:auth})).status,429);
});
