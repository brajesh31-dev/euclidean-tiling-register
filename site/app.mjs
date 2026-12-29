import {initial,presets,valid,inspect,visible,commit,undo,equal} from "./model.mjs";
const $=id=>document.getElementById(id);
let applied={...initial},draft={...initial},history=[],step=inspect(initial).steps.length;
const text=(id,s)=>{$(id).textContent=s};
const ns="http://www.w3.org/2000/svg";
function node(tag,attrs){
 const el=document.createElementNS(ns,tag);
 for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
 return el;
}
function draw(id,s,r,n){
 const svg=$(id);svg.replaceChildren();
 if(!r)return;
 svg.append(node("rect",{x:12,y:12,width:s.w*11,height:s.h*11,class:"outline"}));
 for(const t of visible(r,n).tiles){
  svg.append(node("rect",{x:12+11*t.x,y:12+11*t.y,width:11*t.side,
   height:11*t.side,class:"tile tone"+(t.step%5),"data-step":t.step,"data-side":t.side}));
 }
}
const receipt=(s,r)=>s.w+" × "+s.h+" · gcd "+r.gcd+" · "+r.tiles.length+
 " squares · "+r.area+" square units";
function table(r){
 $("rows").replaceChildren();
 r.steps.forEach((s,i)=>{
  const tr=document.createElement("tr");
  if(i<step)tr.className="revealed";
  for(const u of [i+1,s.a,s.b,s.q,s.r]){
   const td=document.createElement("td");td.textContent=u;tr.append(td);
  }
  $("rows").append(tr);
 });
}
function sync(){for(const key of ["w","h"])$(key).value=String(draft[key]);}
function refresh(message){
 const a=inspect(applied);step=Math.min(step,a.steps.length);
 draw("graph",applied,a,step);table(a);text("applied-receipt",receipt(applied,a));
 $("step").max=String(a.steps.length);$("step").value=String(step);
 text("step-label",step+" / "+a.steps.length);
 text("coverage",visible(a,step).area+" / "+a.area+" square units covered");
 const d=inspect(draft);
 if(d){
  draw("draft-graph",draft,d,d.steps.length);text("draft-receipt",receipt(draft,d));
  $("apply").disabled=equal(applied,draft);text("status",message);
 }else{
  draw("draft-graph",draft,null,0);text("draft-receipt","Invalid draft");
  $("apply").disabled=true;text("status","Use positive integer dimensions 1 through 16");
 }
 $("undo").disabled=!history.length;text("history",history.length);
}
for(const key of ["w","h"]){
 $(key).addEventListener("input",()=>{
  draft[key]=$(key).value===""?NaN:Number($(key).value);refresh("Draft changed");
 });
}
$("step").addEventListener("input",()=>{step=Number($("step").value);refresh("Step selected");});
presets.forEach((s,i)=>{
 const b=document.createElement("button");b.id="preset-"+i;
 b.textContent=["13 × 8","12 × 8","8 × 13","7 × 7","16 × 1"][i];
 b.addEventListener("click",()=>{draft={...s};sync();refresh("Preset drafted");});
 $("presets").append(b);
});
$("apply").addEventListener("click",()=>{
 ({applied,history}=commit(applied,draft,history));step=inspect(applied).steps.length;
 refresh("Applied");
});
$("undo").addEventListener("click",()=>{
 ({applied,history}=undo(applied,history));draft={...applied};sync();
 step=inspect(applied).steps.length;refresh("Undone");
});
$("reset").addEventListener("click",()=>{
 applied={...initial};draft={...initial};history=[];sync();
 step=inspect(applied).steps.length;refresh("Reset");
});
sync();refresh("Ready");
