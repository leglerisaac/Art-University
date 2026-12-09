import http from "node:http";
import {HttpError,policy,validateSubmission,limiter} from "./policy.mjs";
const MAX_BODY=16*1024;
function send(res,status,data){
  if(res.destroyed||res.writableEnded)return;
  res.writeHead(status,{"Content-Type":"application/json; charset=utf-8"});
  res.end(JSON.stringify(data));
}
async function readJson(req){
  if(!/^application\/json(?:\s*;\s*charset=utf-8)?$/i.test(req.headers["content-type"]||""))throw new HttpError(415,"content_type","Use application/json.");
  if(req.headers["content-encoding"]&&req.headers["content-encoding"]!=="identity")throw new HttpError(415,"encoding","Compressed bodies are not accepted.");
  const length=req.headers["content-length"];
  if(length!==undefined&&(!/^\d+$/.test(length)||Number(length)>MAX_BODY))throw new HttpError(413,"body_size","Metadata exceeds 16 KiB.");
  const chunks=[];let total=0;
  for await(const chunk of req){total+=chunk.length;if(total>MAX_BODY)throw new HttpError(413,"body_size","Metadata exceeds 16 KiB.");chunks.push(chunk)}
  try{return JSON.parse(Buffer.concat(chunks).toString("utf8"))}catch{throw new HttpError(400,"invalid_json","Invalid JSON.")}
}
export function createApi({verify,origins=["https://leglerisaac.github.io"],clock=Date.now,ipLimit=120,userLimit=30,localTestHtml=null}){
  const allowed=new Set(origins);
  const ipRate=limiter({limit:ipLimit,windowMs:60000,now:clock});
  const userRate=limiter({limit:userLimit,windowMs:60000,now:clock});
  const server=http.createServer({maxHeaderSize:8192,requestTimeout:15000,headersTimeout:10000,keepAliveTimeout:5000},async(req,res)=>{
    const origin=req.headers.origin;
    res.setHeader("Cache-Control","no-store");
    res.setHeader("X-Content-Type-Options","nosniff");
    res.setHeader("Referrer-Policy","no-referrer");
    res.setHeader("X-Frame-Options","DENY");
    res.setHeader("Vary","Origin");
    try{
      if(origin&&!allowed.has(origin))throw new HttpError(403,"origin","Origin not permitted.");
      if(origin)res.setHeader("Access-Control-Allow-Origin",origin);
      if(localTestHtml&&req.url==="/local-test"&&req.method==="GET"&&req.headers.host==="localhost:8088"){res.writeHead(200,{"Content-Type":"text/html; charset=utf-8","Content-Security-Policy":"frame-ancestors 'none'; base-uri 'none'; object-src 'none'"});res.end(localTestHtml);return}
      if(req.url==="/health"&&req.method==="GET"){send(res,200,{status:"ok",phase:3,uploadsEnabled:false});return}
      if(!["/v1/session","/v1/upload-policy","/v1/submissions/preflight"].includes(req.url))throw new HttpError(404,"not_found","Unknown endpoint.");
      if(!ipRate(req.socket.remoteAddress||"unknown"))throw new HttpError(429,"rate_limit","Too many requests.");
      if(req.method==="OPTIONS"){
        if(!origin)throw new HttpError(400,"origin","Origin required.");
        res.setHeader("Access-Control-Allow-Methods","GET, POST, OPTIONS");
        res.setHeader("Access-Control-Allow-Headers","Authorization, Content-Type");
        res.setHeader("Access-Control-Max-Age","300");
        res.writeHead(204);res.end();return;
      }
      const expected=req.url==="/v1/submissions/preflight"?"POST":"GET";
      if(req.method!==expected){res.setHeader("Allow",expected);throw new HttpError(405,"method","Method not allowed.")}
      const token=/^Bearer ([A-Za-z0-9._-]{20,4096})$/.exec(req.headers.authorization||"");
      if(!token)throw new HttpError(401,"unauthenticated","Firebase ID token required.");
      let claims;
      try{claims=await verify(token[1])}catch{throw new HttpError(401,"invalid_token","Token invalid, expired or unavailable.")}
      if(!claims||typeof claims.uid!=="string"||!claims.uid||claims.uid.length>128)throw new HttpError(401,"invalid_token","Invalid account.");
      if(!userRate(claims.uid))throw new HttpError(429,"rate_limit","Too many account requests.");
      if(req.url==="/v1/session"){send(res,200,{authenticated:true,uid:claims.uid});return}
      if(req.url==="/v1/upload-policy"){send(res,200,{...policy,uploadsEnabled:false,quotaEnforced:false});return}
      const result=validateSubmission(await readJson(req));
      send(res,200,{...result,metadataValid:true,uploadsEnabled:false,contentVerified:false,quotaEnforced:false});
    }catch(e){
      if(e.status===429)res.setHeader("Retry-After","60");
      if(e.status===413)res.setHeader("Connection","close");
      send(res,e instanceof HttpError?e.status:500,{error:e instanceof HttpError?e.code:"internal_error",message:e instanceof HttpError?e.message:"Request failed."});
    }
  });
  server.maxConnections=100;server.maxRequestsPerSocket=100;
  return server;
}
