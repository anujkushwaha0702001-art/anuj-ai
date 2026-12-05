const API_BASE = "https://anuj-ai-backend.onrender.com"; // Set your deployed backend URL here, e.g. https://your-api.example.com
const $ = (id) => document.getElementById(id);
const messages = $("messages"), welcome = $("welcome"), promptBox = $("prompt");
let history = [];
function addMessage(role, text){ const el=document.createElement("div"); el.className="msg "+role; el.textContent=text; messages.appendChild(el); messages.scrollTop=messages.scrollHeight; return el; }
function localReply(text){
 const t=text.toLowerCase();
 if(/^(hi|hello|hey|hlo)\b/.test(t)) return "Areyyy bhai 😂 bol, kya scene hai?";
 if(t.includes("who are you")) return "Main ANUJ AI hoon — tera personal digital twin. Abhi mera style profile setup ho raha hai.";
 return "Yrr samajh gaya 😂 Abhi mera AI backend connect nahi hua hai. Backend connect karte hi main proper intelligent replies de paunga. Filhaal apne style ke examples My style profile mein add kar de.";
}
async function send(text){
 if(!text.trim()) return;
 welcome.style.display="none"; addMessage("user",text); history.push({role:"user",content:text}); promptBox.value="";
 const thinking=addMessage("ai","Thinking…");
 try{
  if(!API_BASE){thinking.textContent=localReply(text);history.push({role:"assistant",content:thinking.textContent});return;}
  let token=sessionStorage.getItem("anuj_session")||"";
  if(!token){ token=prompt("Enter your private ANUJ AI password:")||""; if(!token){thinking.textContent="Login cancelled.";return;} sessionStorage.setItem("anuj_session",token); }
  const profile=JSON.parse(localStorage.getItem("anuj_profile")||"{}");
  const res=await fetch(API_BASE.replace(/\/$/,"")+"/api/chat",{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+token},body:JSON.stringify({message:text,history:history.slice(0,-1).slice(-10),profile})});
  if(res.status===401) throw new Error("Login required. Backend authentication is not configured in this starter yet.");
  if(!res.ok) throw new Error("Backend error "+res.status);
  const data=await res.json(); thinking.textContent=data.reply||"No reply received."; history.push({role:"assistant",content:thinking.textContent});
 }catch(e){thinking.textContent="Connection issue: "+e.message;}
}
$("chatForm").addEventListener("submit",e=>{e.preventDefault();send(promptBox.value)});
promptBox.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();$("chatForm").requestSubmit()}});
document.querySelectorAll(".suggestion").forEach(b=>b.addEventListener("click",()=>send(b.textContent)));
$("clearBtn").addEventListener("click",()=>{messages.innerHTML="";history=[];welcome.style.display="block"});
$("profileBtn").addEventListener("click",()=>$("profileDialog").showModal());
$("saveProfile").addEventListener("click",()=>{localStorage.setItem("anuj_profile",JSON.stringify({examples:$("examples").value,notes:$("extra").value}));$("savedMsg").textContent="Saved on this device.";});
const defaultProfile = {
 examples: "Yrr mujhe na 2 step verification pasnd haii ek baari me clarity nhii miltii 😞\\nKya pta saamne waala insaan chahta ho kii ye confirm karne ke liye puchey tbb jaake me apna gussa nikaalu ya rukk jau isliye me confirm karleta tha\\nBut thikk haii yrr ab nhii krenge confirm aapke liye 😞\\nThik hai phir ab kya hi bole\\nAccha kal baat karte hai abhi bahr hu me jara\\nYrr sachme tumhare alawa kisi se baat karne ka mnn nhi hai mera",
 notes: "Casual Roman Hinglish. Uses yrr/yr, nhi, bhii, krlo/krni, btao, thik, accha. Short messages for simple things; longer multi-line thoughts for explanations. Direct, candid, sometimes teasing; uses emojis occasionally, not in every message. Prefer clarity and natural spoken phrasing over polished formal Hindi. For emotional topics, be honest and emotionally expressive in the same direct, sincere style; do not become artificially formal, overly comforting, or melodramatic."
};
const p=JSON.parse(localStorage.getItem("anuj_profile")||"{}");
$("examples").value=p.examples||defaultProfile.examples;
$("extra").value=p.notes||defaultProfile.notes;
if(API_BASE)$("coreStatus").textContent="Backend URL configured";
