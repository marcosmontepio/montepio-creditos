const base="https://uilvxsxekscvkpwvdsij.supabase.co/rest/v1/solicitacoes_demo";
const profiles=["MEI","Microempresa","Empresa de pequeno porte"],terms=[3,6,9,12];
const response=(body,status=200)=>Response.json(body,{status,headers:{"Cache-Control":"no-store, private","X-Content-Type-Options":"nosniff"}});
const fail=(message,status)=>response({error:message},status);
const toDemo=row=>({id:"DEMO-"+String(row.id).padStart(3,"0"),name:"Empresa Exemplo "+String(row.id).padStart(3,"0"),profile:row.perfil,amount:row.valor,term:row.prazo,status:row.status});
const keyset=(body,keys)=>Object.keys(body).length===keys.length&&keys.every(key=>Object.hasOwn(body,key));
export function makeSandboxHandler(env=process.env, fetcher=fetch){
return async function handle(req){
if(env.VERCEL_ENV!=="preview"||env.VERCEL_GIT_COMMIT_REF!=="hubcred-sandbox-testes"||env.HUBCRED_SANDBOX_ENABLED!=="true")return fail("Sandbox desativado.",503);
const key=env.HUBCRED_SANDBOX_SECRET_KEY;if(!key?.startsWith("sb_secret_"))return fail("Configuração do sandbox incompleta.",503);
const host=req.headers.get("host");if(!host||!/^[a-z0-9-]+\.vercel\.app$/i.test(host)||req.headers.get("origin")!=="https://"+host)return fail("Origem não permitida.",403);
if(req.method!=="POST"||!req.headers.get("content-type")?.includes("application/json"))return fail("Formato inválido.",400);
let body;try{const raw=await req.text();if(raw.length>500)return fail("Dados excedem limite.",413);body=JSON.parse(raw);if(!body||typeof body!=="object"||Array.isArray(body))return fail("Dados inválidos.",400);}catch{return fail("Dados inválidos.",400);}
const call=(suffix="",init={})=>fetcher(base+suffix,{...init,signal:AbortSignal.timeout(8000),headers:{apikey:key,"Content-Type":"application/json",Prefer:"return=representation",...(init.headers||{})}});
const read=async()=>{const r=await call("?select=id,perfil,valor,prazo,status&order=id.asc&limit=20");if(!r.ok)throw Error("read");const rows=await r.json();if(!Array.isArray(rows))throw Error("invalid");return rows;};
try{
if(body.acao==="listar"&&keyset(body,["acao"]))return response({rows:(await read()).map(toDemo)});
if(body.acao==="criar"&&keyset(body,["acao","amount","term","profile"])){
const {amount,term,profile}=body;if(!Number.isInteger(amount)||amount<1000||amount>20000||amount%500!==0||!terms.includes(term)||!profiles.includes(profile))return fail("Use somente valores fictícios.",400);
for(let attempt=0;attempt<3;attempt++){const rows=await read();let id=6;while(rows.some(row=>row.id===id))id++;if(id>20)return fail("Limite de exemplos atingido.",409);const r=await call("",{method:"POST",body:JSON.stringify({id,perfil:profile,valor:amount,prazo:term,status:"pending"})});if(r.status===409)continue;if(!r.ok)throw Error("write");const data=await r.json();return response({row:toDemo(data[0])},201);}return fail("Tente novamente.",409);}
if(body.acao==="alterar"&&keyset(body,["acao","id","status"])){
if(typeof body.id!=="string"||!/^DEMO-0(?:0[1-9]|1[0-9]|20)$/.test(body.id)||!["approved","rejected"].includes(body.status))return fail("Status de demonstração inválido.",400);
const id=Number(body.id.slice(-3));const r=await call("?id=eq."+id+"&status=eq.pending",{method:"PATCH",body:JSON.stringify({status:body.status})});if(!r.ok)throw Error("update");const rows=await r.json();if(!rows.length)return fail("Pedido fictício não está em análise.",409);return response({row:toDemo(rows[0])});}
return fail("Ação inválida.",400);
}catch{return fail("Banco de testes indisponível.",503);}
};
}
export default {fetch:makeSandboxHandler()};