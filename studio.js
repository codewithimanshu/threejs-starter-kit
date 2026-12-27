import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const $=id=>document.getElementById(id)
const canvas=document.querySelector('canvas')
const nav=[...document.querySelectorAll('nav button')]
const tips=[
 ['Frame the scene','Follow the grid with the camera slider. Parallel lines stay parallel in an orthographic view. Select 02 to build the room.'],
 ['Shape the light','Move the key light from left to right. Watch where the window frame casts its shadow. Choose 03 to furnish the room.'],
 ['Group the meshes','The desk, chair and books are built from rounded boxes. Hide them by choosing 02 or add the computer with 04.'],
 ['Pick the monitor','Click the monitor to switch it on or off. Choose 01 to rebuild the scene from an empty grid.']
]
const scene=new T.Scene()
const camera=new T.OrthographicCamera(-1,1,1,-1,.1,60)
const context=canvas.getContext('webgl2',{antialias:true,alpha:true})
if(!context){
 $('title').textContent='WebGL 2 unavailable'
 $('help').textContent='Enable hardware acceleration and reload, or open the source guide below.'
 for(const e of document.querySelectorAll('button,input'))e.disabled=true
 canvas.replaceWith(Object.assign(document.createElement('img'),{src:'preview.png',alt:'Preview of the finished room',width:$('view').clientWidth}))
}else start()

function start(){
 const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
 renderer.setPixelRatio(Math.min(devicePixelRatio,2))
 renderer.shadowMap.enabled=true
 const light=new T.DirectionalLight('#fff0d1',2.6)
 light.castShadow=true
 light.shadow.mapSize.set(1024,1024)
 Object.assign(light.shadow.camera,{left:-6,right:6,top:6,bottom:-6})
 light.shadow.normalBias=.016
 scene.add(light,new T.HemisphereLight('#fffaff','#ffd0ab',1.85))
 const grid=new T.GridHelper(6,12,0xd44927,0x728777)
 scene.add(grid)
 const groups=[new T.Group(),new T.Group(),new T.Group()]
 scene.add(...groups)
 let group=groups[0]
 function box(color,x,y,z,w,h,d,r=.035){
 const mesh=new T.Mesh(new RoundedBoxGeometry(w,h,d,2,r),new T.MeshStandardMaterial({color}))
 mesh.position.set(x,y,z)
 mesh.receiveShadow=mesh.castShadow=true
 group.add(mesh)
 return mesh
 }
 const cream=0xffe2ac,wood=0xb45b32,ink=0x183938,orange=0xfc5525
 // Shell and window
 box(wood,0,-.14,0,6,.28,5)
 for(let i=0;i<10;i++)box(i%2?0xefae6e:0xf1b77a,0,0,i*.5-2.25,6,.05,.49)
 box(0x246358,0,2,-2.46,6,4,.15)
 box(cream,-2.94,2,0,.14,4,5)
 box(0x79cee5,-2.84,2.4,-.15,.1,2,3)
 for(const z of [-1.65,-.15,1.35])box(wood,-2.74,2.4,z,.15,2.12,.1)
 for(const y of [1.4,2.65,3.4])box(wood,-2.74,y,-.15,.16,.1,3.15)
 box(cream,-2.61,1.33,-.15,.48,.12,3.32)
 // Sunset print
 box(wood,1.62,2.63,-2.32,1.33,1.75,.11)
 box(cream,1.62,2.63,-2.25,1.22,1.64,.05)
 box(orange,1.62,2.78,-2.2,.84,.84,.06,.42)
 for(let i=0;i<4;i++)box(i%2?ink:wood,1.62,2.1+i*.12,-2.14,.94,.07,.08)
 group=groups[1]
 box(0x477465,.22,.04,.55,4.3,.04,3.25)
 for(const x of [-1.7,1.7])for(const z of [-1.95,-.54])box(ink,x,.77,z,.15,1.5,.15)
 box(wood,0,1.46,-1.25,4.35,.22,2)
 box(0xf6b16d,0,1.58,-1.25,4.38,.08,2)
 for(const x of [-.51,.51])for(const z of [.59,1.52])box(ink,x,.45,z,.1,.9,.1)
 box(orange,0,.96,1.05,1.35,.23,1.22,.11)
 box(orange,0,1.49,1.61,1.35,1,.18,.09)
 for(let i=0;i<3;i++)box([ink,cream,orange][i],1.48,1.7+i*.16,-1.4,.77,.15,.81).rotation.y=i*.11
 box(orange,-1.53,1.88,-1.36,.56,.51,.56,.1)
 for(let i=-2;i<=2;i++)box(i%2?0x45974a:0x72ac39,-1.53+i*.14,2.3,-1.36+i*.09,.2,.78,.2,.1).rotation.z=-i*.45
 group=groups[2]
 box(ink,0,1.72,-1.62,1.2,.22,.81)
 box(cream,0,2.5,-1.62,1.66,1.44,.99,.15)
 const display=box(ink,0,2.58,-1.12,1.37,.97,.1,.05)
 const pixels=[]
 for(const x of [-.25,.25])pixels.push(box(cream,x,2.72,-1.06,.1,.21,.04))
 for(let i=-2;i<=2;i++)pixels.push(box(cream,i*.11,2.37+.02*i*i,-1.06,.12,.08,.04))
 box(orange,.56,1.96,-1.11,.19,.09,.06)
 box(cream,0,1.68,-.65,1.64,.12,.57)
 for(let i=0;i<10;i++)for(let j=0;j<3;j++)box(i===9?orange:ink,i*.15-.68,1.76,-.81+j*.15,.12,.065,.12)
 let step=3,on=true
 function render(){
 const w=canvas.clientWidth,h=canvas.clientHeight
 const angle=+$('angle').value*Math.PI/180
 const span=Math.max(8.9*h/w,8.3)
 Object.assign(camera,{left:-span*w/h/2,right:span*w/h/2,top:span/2,bottom:-span/2})
 camera.position.set(12*Math.sin(angle),8.7,12*Math.cos(angle))
 camera.lookAt(0,1.8,0)
 camera.updateProjectionMatrix()
 light.position.set(+$('sun').value,7,4)
 $('a').value=$('angle').value+'°'
 $('s').value=$('sun').value
 grid.visible=step===0
 groups.forEach((g,i)=>g.visible=i<step)
 nav.forEach((b,i)=>b.setAttribute('aria-pressed',i===step))
 $('title').textContent=tips[step][0]
 $('help').textContent=tips[step][1]
 pixels.forEach(m=>m.visible=on)
 display.material.color.set(on?0x14766b:0x142429)
 $('pick').disabled=step!==3
 $('pick').textContent=step===3?'Switch monitor '+(on?'off':'on'):'Monitor available in 04'
 renderer.render(scene,camera)
 }
 nav.forEach((b,i)=>b.onclick=()=>{step=i;render()})
 $('angle').oninput=$('sun').oninput=render
 $('pick').onclick=()=>{on=!on;render()}
 canvas.onclick=e=>{
 const ray=new T.Raycaster()
 ray.setFromCamera({x:2*e.offsetX/canvas.clientWidth-1,y:1-2*e.offsetY/canvas.clientHeight},camera)
 if(step===3&&ray.intersectObject(groups[2]).length)$('pick').click()
 }
 new ResizeObserver(()=>{renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);render()}).observe(canvas)
}
