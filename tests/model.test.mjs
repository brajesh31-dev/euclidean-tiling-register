import assert from "node:assert/strict";
import test from "node:test";
import {initial,valid,inspect,visible,commit,undo} from "../site/model.mjs";
test("all bounded rectangles cover exact cells",()=>{
 for(let w=1;w<=16;w++)for(let h=1;h<=16;h++){
  const r=inspect({w,h}),cells=new Set();
  let gcd=1;
  for(let d=1;d<=Math.min(w,h);d++)if(w%d===0&&h%d===0)gcd=d;
  assert.equal(r.gcd,gcd);
  assert.equal(r.area,w*h);
  let rem=w*h;
  r.steps.forEach((s,i)=>{
   assert.equal(s.a,s.b*s.q+s.r);
   assert.ok(s.r>=0&&s.r<s.b);
   assert.equal(s.before.w*s.before.h,rem);
   const batch=r.tiles.filter(t=>t.step===i);
   assert.equal(batch.length,s.q);
   for(const t of batch){
    assert.equal(t.side,s.b);
    assert.ok(t.x>=0&&t.y>=0&&t.x+t.side<=w&&t.y+t.side<=h);
    for(let x=t.x;x<t.x+t.side;x++)for(let y=t.y;y<t.y+t.side;y++){
     const key=x+","+y;assert.ok(!cells.has(key));cells.add(key);
    }
   }
   rem=s.after.w*s.after.h;
   assert.equal(cells.size,w*h-rem);
   assert.equal(visible(r,i+1).area,cells.size);
  });
  assert.equal(rem,0);assert.equal(cells.size,w*h);
  assert.equal(visible(r,0).area,0);assert.equal(visible(r,r.steps.length).area,w*h);
  assert.equal(r.tiles.at(-1).side,gcd);
 }
});
test("declared exact geometry and invalid",()=>{
 const r=inspect(initial);
 assert.deepEqual(r.steps.map(s=>[s.a,s.b,s.q,s.r]),
  [[13,8,1,5],[8,5,1,3],[5,3,1,2],[3,2,1,1],[2,1,2,0]]);
 assert.deepEqual(r.tiles.map(t=>[t.x,t.y,t.side]),[[0,0,8],[8,0,5],[8,5,3],
  [11,5,2],[11,7,1],[12,7,1]]);
 assert.equal(visible(r,1).area,64);
 assert.equal(inspect({w:7,h:7}).tiles.length,1);
 assert.equal(inspect({w:16,h:1}).tiles.length,16);
 for(const s of [null,{}, {w:0,h:8},{w:17,h:8},{w:1.5,h:1},{w:"2",h:2}]){
  assert.equal(valid(s),false);assert.equal(inspect(s),null);
 }
 assert.equal(visible(r,-1),null);assert.equal(visible(r,6),null);
});
test("snapshot transactions",()=>{
 let applied={...initial},history=[];
 ({applied,history}=commit(applied,{w:12,h:8},history));
 assert.deepEqual(applied,{w:12,h:8});assert.equal(history.length,1);
 ({applied,history}=commit(applied,{w:12,h:0},history));assert.equal(history.length,1);
 ({applied,history}=undo(applied,history));assert.deepEqual(applied,initial);
 assert.equal(history.length,0);
 for(let i=0;i<40;i++)({applied,history}=commit(applied,{w:1+i%2,h:2},history));
 assert.equal(history.length,32);
});
