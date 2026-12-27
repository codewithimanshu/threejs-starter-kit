const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
const browser=await chromium.launch({channel:'chromium',args:['--enable-gpu']})
try {
for(const width of [1280,390]){
const p=await browser.newPage({viewport:{width,height:850},hasTouch:true,offline:true})
p.setDefaultTimeout(90000);const errors=[]
p.on('pageerror',e=>errors.push(e.message))
await p.goto(require('node:url').pathToFileURL(__dirname+'/index.html').href)
await p.waitForFunction(()=>document.querySelector('h2').textContent==='Pick the monitor')
const canvas=p.locator('canvas')
if(width===1280&&process.env.PREVIEW)await canvas.screenshot({path:'preview.png'})
assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
const rect=await canvas.boundingBox()
const x=rect.x+rect.width*.56,y=rect.y+rect.height*.35
if(width===390)await p.touchscreen.tap(x,y);else await p.mouse.click(x,y)
assert.match(await p.innerText('#pick'),/on$/)
await p.press('#pick','Enter')
assert.match(await p.innerText('#pick'),/off$/)
for(const b of await p.locator('nav button').all()){await b.click();assert.equal(await b.getAttribute('aria-pressed'),'true')}
await p.press('#angle','ArrowLeft')
await p.press('#sun','ArrowLeft')
assert.equal(await p.innerText('#a'),'33°')
assert.equal(await p.innerText('#s'),'3')
assert.deepEqual(errors,[])
console.log(width,'passed')
await p.close()
}
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
