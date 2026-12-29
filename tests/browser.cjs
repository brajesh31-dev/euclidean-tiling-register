const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/euclidean-tiling-register/";
const known=new Set(fs.readdirSync(root,{recursive:true})
  .filter(f=>fs.statSync(path.join(root,f)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",
  ".svg":"image/svg+xml",".xml":"application/xml",".txt":"text/plain"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":
    u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):"";
  const ok=known.has(file);
  if(!ok)file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});

async function run(browser,url,width,motion){
  const c=await browser.newContext({viewport:{width,height:900},
    hasTouch:width<=390,reducedMotion:motion});
  const p=await c.newPage(),errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  assert.equal((await p.goto(url)).status(),200);
  const read=id=>p.locator("#"+id).textContent();
  const value=id=>p.locator("#"+id).inputValue();
  const click=async id=>{
    if(width<=390)await p.locator("#"+id).tap();
    else await p.locator("#"+id).click();
  };
  await p.waitForFunction(()=>document.querySelector("#graph .tile"));
  const tiles=async id=>p.locator("#"+id+" .tile").evaluateAll(els=>
   els.map(el=>["x","y","width","height"].map(a=>el.getAttribute(a))));
  const original=await tiles("graph");
  assert.deepEqual(original,[["12","12","88","88"],["100","12","55","55"],
   ["100","67","33","33"],["133","67","22","22"],["133","89","11","11"],
   ["144","89","11","11"]]);
  assert.equal(await read("applied-receipt"),"13 × 8 · gcd 1 · 6 squares · 104 square units");
  assert.equal(await read("coverage"),"104 / 104 square units covered");
  assert.deepEqual(await p.locator("#rows tr").first().locator("td").allTextContents(),
   ["1","13","8","1","5"]);
  await p.locator("#step").focus();await p.keyboard.press("Home");
  assert.equal(await tiles("graph").then(a=>a.length),0);
  assert.equal(await read("coverage"),"0 / 104 square units covered");
  await p.keyboard.press("ArrowRight");assert.equal(await value("step"),"1");
  assert.deepEqual(await tiles("graph"),[["12","12","88","88"]]);
  assert.equal(await read("coverage"),"64 / 104 square units covered");
  await p.keyboard.press("End");assert.deepEqual(await tiles("graph"),original);
  await click("preset-1");
  assert.equal(await read("draft-receipt"),"12 × 8 · gcd 4 · 3 squares · 96 square units");
  assert.deepEqual(await tiles("graph"),original);
  await click("apply");assert.equal(await read("history"),"1");
  assert.deepEqual(await tiles("graph"),[["12","12","88","88"],["100","12","44","44"],
   ["100","56","44","44"]]);
  await click("undo");assert.deepEqual(await tiles("graph"),original);
  await click("preset-2");await click("apply");
  assert.deepEqual((await tiles("graph"))[1],["12","100","55","55"]);
  await p.locator("#w").fill("17");assert.equal(await read("draft-receipt"),"Invalid draft");
  assert.ok(await p.locator("#apply").isDisabled());
  await click("preset-3");await click("apply");assert.equal((await tiles("graph")).length,1);
  await click("preset-4");await click("apply");assert.equal((await tiles("graph")).length,16);
  await click("reset");assert.equal(await read("history"),"0");
  assert.deepEqual(await tiles("graph"),original);
  const layout=await p.evaluate(()=>({viewport:innerWidth,width:document.documentElement.scrollWidth,
    table:document.querySelector(".tablewrap").clientWidth,
    tableScroll:document.querySelector(".tablewrap").scrollWidth}));
  assert.ok(layout.width<=layout.viewport,JSON.stringify({width,motion,layout}));
  if(width===320)assert.ok(layout.tableScroll>layout.table);
  assert.equal((await p.goto(url+"absent")).status(),404);
  assert.deepEqual(errors,[]);
  await c.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH);
  await new Promise(r=>server.listen(0,"127.0.0.1",r));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
    headless:true,args:["--no-sandbox"]});
  try{
    for(const width of [1280,768,390,320]){
      for(const motion of ["reduce","no-preference"]){
        await run(browser,"http://127.0.0.1:"+server.address().port+prefix,width,motion);
      }
    }
  }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
