"use strict";
// Small-data synchronization only. Files must never be stored here.
(() => {
  const study=window.academyStudy;
  const LIMIT=600000;
  let ctx=null, sdkPromise=null;
  const canonical=value=>JSON.stringify(value,(_k,v)=>v&&typeof v==="object"&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
  const encode=s=>canonical(s);
  const parse=payload=>{const s=JSON.parse(payload);if(!study.valid(s))throw Error("Cloud study data has an unsupported format.");return s};
  const size=s=>new TextEncoder().encode(s).length;
  const readMeta=key=>{try{const m=JSON.parse(localStorage.getItem(key+":cloud"));return m&&Number.isInteger(m.revision)&&typeof m.payload==="string"?m:null}catch{return null}};
  const writeMeta=(c,revision,payload)=>{localStorage.setItem(c.key+":cloud",JSON.stringify({revision,payload}))};
  const active=c=>ctx===c&&study.key()===c.key&&study.user()?.uid===c.uid;
  function paint(){
    const el=document.getElementById("cloud-status");if(!el)return;
    el.replaceChildren();
    const p=document.createElement("p");p.textContent=ctx?.message||"Connecting to Firestore…";el.append(p);
    if(!ctx)return;
    const add=(label,action)=>{const b=document.createElement("button");b.type="button";b.className="secondary";b.textContent=label;b.dataset.cloudAction=action;b.disabled=ctx.running;el.append(b)};
    if(ctx.conflict){add("Keep this device's progress","local");add("Use cloud progress","remote");const note=document.createElement("p");note.textContent="Your local and cloud records differ. Export a JSON backup before replacing either version.";el.append(note)}
    else add("Sync now","sync");
  }
  function status(c,message){if(active(c)){c.message=message;paint()}}
  function schedule(c,delay=1200){if(!active(c)||c.conflict)return;clearTimeout(c.timer);c.timer=setTimeout(()=>sync(c),delay)}
  async function db(){
    if(!sdkPromise)sdkPromise=Promise.all([import("https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js"),import("https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js")]).then(([app,fs])=>({fs,db:fs.getFirestore(app.getApp())})).catch(e=>{sdkPromise=null;throw e});
    return sdkPromise
  }
  // Pure decision function. Never automatically overwrite two divergent versions.
  function decide(local,meta,remote,empty,resolution){
    if(remote&&remote.payload===local)return "same";
    if(resolution&&remote?.revision===resolution.revision&&remote?.payload===resolution.payload)return resolution.choice==="local"?"write":"adopt";
    if(resolution)return "conflict";
    if(!remote)return meta?"conflict":"write";
    if(!meta)return empty?"adopt":"conflict";
    if(local===meta.payload)return "adopt";
    if(remote.revision===meta.revision&&remote.payload===meta.payload)return "write";
    return "conflict";
  }
  async function sync(c,resolution=null){
    if(!active(c)||c.running||c.conflict&&!resolution)return;
    clearTimeout(c.timer);c.running=true;status(c,"Syncing study progress…");
    let again=false;
    try{
      const snapshot=study.snapshot(), local=encode(snapshot), meta=readMeta(c.key);
      if(size(local)>LIMIT)throw Error("Study data exceeds the 600 KB sync limit. Export a backup; local progress is retained.");
      const connection=await db();if(!active(c))return;
      const {fs,db:database}=connection,ref=fs.doc(database,"users",c.uid,"study","state");
      const result=await fs.runTransaction(database,async tx=>{
        if(!active(c))throw Error("Account changed.");
        const doc=await tx.get(ref);
        const remote=doc.exists()?doc.data():null;
        if(remote&&(!Number.isInteger(remote.revision)||remote.revision<1||remote.schemaVersion!==1||typeof remote.payload!=="string"||size(remote.payload)>LIMIT))throw Error("Cloud study data has an unsupported format. Local progress is retained.");
        if(remote)parse(remote.payload);
        const mode=decide(local,meta,remote,study.empty(snapshot),resolution);
        if(mode==="write"){
          const revision=(remote?.revision||0)+1;
          tx.set(ref,{schemaVersion:1,revision,payload:local,updatedAt:fs.serverTimestamp()});
          return {mode,revision,payload:local};
        }
        return {mode,remote};
      });
      if(!active(c))return;
      if(result.mode==="conflict"){
        // A missing remote after a previous sync is also a conflict. Allow
        // explicitly recreating it, but never erase local data automatically.
        c.conflict=result.remote?{revision:result.remote.revision,payload:result.remote.payload}:{revision:undefined,payload:undefined};
        status(c,"Sync paused: local and cloud progress differ.");return;
      }
      c.conflict=null;
      if(result.mode==="adopt"){
        if(encode(study.snapshot())!==local){again=true;status(c,"Local changes pending; checking again…");return}
        if(!result.remote||!study.apply(c.key,parse(result.remote.payload)))throw Error("Cloud progress could not be applied. Your local copy is retained.");
        writeMeta(c,result.remote.revision,result.remote.payload);
      }else if(result.mode==="same"){writeMeta(c,result.remote.revision,result.remote.payload)}
      else{writeMeta(c,result.revision,result.payload)}
      const latest=encode(study.snapshot());
      const acknowledged=result.mode==="write"?result.payload:result.remote.payload;
      again=latest!==acknowledged;
      status(c,again?"Local changes pending…":"Synced to Firestore · "+new Date().toLocaleTimeString());
    }catch(e){
      if(active(c)){
        const code=String(e?.code||"");
        const message=code.includes("permission-denied")?"Firestore access denied. Publish the account-only security rules in Firebase Console. Local progress is retained.":code.includes("unavailable")||!navigator.onLine?"Offline or Firestore unavailable. Local progress is retained; sync will retry when connected.":code.includes("not-found")?"Create the Firestore database in Firebase Console. Local progress is retained.":e.message?.startsWith("Study data exceeds")||e.message?.startsWith("Cloud study data")?e.message:"Cloud sync failed. Local progress is retained. Use Sync now to retry.";
        status(c,message);
      }
    }finally{c.running=false;if(active(c)){paint();if(again)schedule(c)}}
  }
  function changed(key){if(!ctx||ctx.key!==key||!active(ctx)||ctx.conflict)return;status(ctx,"Saved on this device · cloud sync pending");schedule(ctx)}
  window.academyCloud={changed,paint};
  window.addEventListener("academy:auth",e=>{
    const user=e.detail.status==="signed-in"?e.detail.user:null;
    if(user&&ctx?.uid===user.uid&&ctx.key===study.key())return;
    if(ctx)clearTimeout(ctx.timer);
    ctx=user?{uid:user.uid,key:study.key(),timer:null,running:false,conflict:null,message:"Connecting to Firestore…"}:null;
    if(ctx){paint();schedule(ctx,0)}
  });
  document.addEventListener("click",e=>{
    const b=e.target.closest("[data-cloud-action]");if(!b||!ctx||ctx.running)return;
    const c=ctx,action=b.dataset.cloudAction;
    if(action==="sync"){sync(c);return}
    if(!c.conflict||!["local","remote"].includes(action))return;
    if(action==="remote"&&c.conflict.revision===undefined){status(c,"No cloud record exists. Choose Keep this device's progress to restore it.");return}
    if(!confirm(action==="local"?"Replace the cloud record with this device's progress?":"Replace this device's progress with the cloud record? Export a backup first if needed."))return;
    sync(c,{...c.conflict,choice:action});
  });
  window.addEventListener("online",()=>{if(ctx&&!ctx.conflict)schedule(ctx,0)});
  window.addEventListener("focus",()=>{if(ctx&&!ctx.conflict&&!ctx.running)schedule(ctx,100)});
})();
