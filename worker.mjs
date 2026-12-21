import {run,tools} from './core.mjs'
import {rpc,withReferral} from './rpc.mjs'
const json=(value,status=200)=>Response.json(value,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}})
export default {async fetch(req,env){
 const url=new URL(req.url),path=url.pathname,origin=req.headers.get('Origin')
 if(origin&&origin!==url.origin)return json({error:'Origin denied'},403)
 if(path==='/api/tools'&&req.method==='GET')return json(tools)
 if(path!=='/mcp'&&path!=='/mcp/'&&path!=='/api/run')return json({error:'Unknown route'},404)
 if(req.method!=='POST')return new Response('Use POST with JSON',{status:405,headers:{Allow:'POST'}})
 if(req.headers.get('content-type')?.split(';')[0].trim()!=='application/json')return json({error:'JSON required'},415)
 if(Number(req.headers.get('content-length'))>16384)return json({error:'Payload too large'},413)
 let m
 try{
 const reader=req.body.getReader(),decoder=new TextDecoder();let buf='',size=0
 while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>16384){await reader.cancel();return json({error:'Payload too large'},413)}buf+=decoder.decode(value,{stream:true})}
 m=JSON.parse(buf+decoder.decode())
 }catch{return json({jsonrpc:'2.0',id:null,error:{code:-32700,message:'Invalid JSON'}},400)}
 if(path==='/api/run'){
 try{return json(withReferral(await run(m?.name,m?.arguments)))}
 catch(e){return json({error:e.message},400)}
 }
 const result=await rpc(m)
 return result?json(result):new Response(null,{status:202})
}}
