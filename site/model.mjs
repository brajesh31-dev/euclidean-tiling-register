export const initial={w:13,h:8};
export const presets=[initial,{w:12,h:8},{w:8,h:13},{w:7,h:7},{w:16,h:1}];
export function valid(s){
 return !!s&&[s.w,s.h].every(n=>Number.isInteger(n)&&n>=1&&n<=16);
}
export function inspect(s){
 if(!valid(s))return null;
 let {w,h}=s,x=0,y=0;
 const steps=[],tiles=[];
 while(w&&h){
  const a=Math.max(w,h),b=Math.min(w,h),q=Math.floor(a/b),r=a%b;
  const step=steps.length;
  const before={x,y,w,h};
  if(w>=h){
   for(let i=0;i<q;i++)tiles.push({x:x+i*b,y,side:b,step});
   x+=q*b;w=r;
  }else{
   for(let i=0;i<q;i++)tiles.push({x,y:y+i*b,side:b,step});
   y+=q*b;h=r;
  }
  steps.push({a,b,q,r,before,after:{x,y,w,h}});
 }
 return {steps,tiles,gcd:steps.at(-1).b,area:s.w*s.h};
}
export function visible(result,n){
 if(!result||!Number.isInteger(n)||n<0||n>result.steps.length)return null;
 const tiles=result.tiles.filter(t=>t.step<n);
 return {tiles,area:tiles.reduce((a,t)=>a+t.side*t.side,0)};
}
export const equal=(a,b)=>!!a&&!!b&&a.w===b.w&&a.h===b.h;
export function commit(applied,draft,history){
 if(!valid(draft)||equal(applied,draft))return {applied,history};
 return {applied:{...draft},history:[...history,{...applied}].slice(-32)};
}
export function undo(applied,history){
 if(!history.length)return {applied,history};
 return {applied:{...history.at(-1)},history:history.slice(0,-1)};
}
