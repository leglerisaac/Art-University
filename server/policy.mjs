import path from "node:path";
export const MiB=1024*1024;
export const policy=Object.freeze({
  maxFiles:5,maxFileBytes:25*MiB,maxSubmissionBytes:75*MiB,
  proposedAccountQuotaBytes:5*1024*MiB,
  allowedTypes:Object.freeze({"image/jpeg":[".jpg",".jpeg"],"image/png":[".png"],"image/webp":[".webp"],"application/pdf":[".pdf"]})
});
export class HttpError extends Error {
  constructor(status,code,message){super(message);this.status=status;this.code=code}
}
const fail=(message)=>{throw new HttpError(400,"invalid_metadata",message)};
const exact=(value,keys)=>value!==null&&typeof value==="object"&&!Array.isArray(value)&&Object.keys(value).length===keys.length&&keys.every(k=>Object.hasOwn(value,k));
const courses=new Set(["ART 201","ART 202","ART 301","ART 302","ART 401","ART 402","ART 501","ART 502"]);
export function validateSubmission(input){
  if(!exact(input,["courseId","assignmentId","files"]))fail("Expected courseId, assignmentId and files only.");
  const {courseId,assignmentId,files}=input;
  if(!courses.has(courseId)||typeof assignmentId!=="string"||!new RegExp("^"+courseId.replace(" ","-")+"-w(?:[1-9]|1[0-2])-(?:practice|reflection)$").test(assignmentId))fail("Unknown course or assignment.");
  if(!Array.isArray(files)||files.length<1||files.length>policy.maxFiles)fail("Choose 1–5 files.");
  let total=0;
  for(const f of files){
    if(!exact(f,["name","type","size"]))fail("Each file requires name, type and size only.");
    if(typeof f.name!=="string"||f.name.length>120||! /^[A-Za-z0-9][A-Za-z0-9 _.-]*$/.test(f.name)||f.name.includes("..")||f.name.endsWith(" ")||f.name.endsWith("."))fail("Unsafe filename. Use letters, numbers, spaces, underscores or hyphens.");
    if(typeof f.type!=="string"||!Object.hasOwn(policy.allowedTypes,f.type)||!policy.allowedTypes[f.type].includes(path.extname(f.name).toLowerCase()))fail("Only matching JPEG, PNG, WebP and PDF extensions are allowed.");
    if(!Number.isSafeInteger(f.size)||f.size<1||f.size>policy.maxFileBytes)throw new HttpError(413,"file_size","Each file must be between 1 byte and 25 MiB.");
    total+=f.size;
  }
  if(total>policy.maxSubmissionBytes)throw new HttpError(413,"submission_size","Combined files must not exceed 75 MiB.");
  return {courseId,assignmentId,fileCount:files.length,declaredBytes:total};
}
export function limiter({limit,windowMs,maxKeys=10000,now=Date.now}){
  const entries=new Map();
  return key=>{
    const t=now();let item=entries.get(key);
    if(!item||item.end<=t){
      if(entries.size>=maxKeys){for(const [k,v] of entries)if(v.end<=t)entries.delete(k)}
      if(entries.size>=maxKeys&&!entries.has(key))return false;
      item={count:0,end:t+windowMs};entries.set(key,item);
    }
    return ++item.count<=limit;
  };
}
