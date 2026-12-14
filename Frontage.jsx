import {useMemo} from 'react'
import {C,photos,Print,canvas,map,say,smile,qr} from './Print'
import {B,Cyl} from './parts'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {DoubleSide} from 'three'

function letter(g,s,x,y,h,c,max,wt=900,align='left'){
  say(g,s,x,y,h,c,align,'"Segoe UI", Arial, sans-serif',wt,max)
}
function logo(g,x,y,w,white=false){
 const a=canvas(500,200,c=>{
  c.drawImage(photos.logo,18,22,208,81,0,0,500,198)
  if(white){c.globalCompositeOperation='source-in';c.fillStyle=C.cream;c.fillRect(0,0,500,200)}
 })
 g.drawImage(a,x,y,w,w*.396)
}
function leaf(g,x,y,r,a,c){
 g.save();g.translate(x,y);g.rotate(a)
 g.fillStyle=c;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(r*.17,-r*.51,r*.68,-r*.26,r,0);g.bezierCurveTo(r*.65,r*.28,r*.29,r*.5,0,0);g.fill()
 g.strokeStyle='#f9e5b380';g.lineWidth=3;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(r*.27,-.02*r,.9*r,0);g.stroke();g.restore()
}
function brandScreen(g,w,h,other){
 const {cream,green,yellow,mocha}=C
 g.fillStyle=other?green:cream;g.fillRect(0,0,w,h)
 const ink=other?cream:green
 logo(g,58,50,274,other)
 smile(g,599,116,67,other?.23:-.21)
 if(!other){
  letter(g,'Sip Fore,',48,326,148,ink,632)
  letter(g,'Smile',46,509,202,ink,604)
  letter(g,'More',49,686,203,ink,591)
  g.lineWidth=22;g.lineCap='round';g.strokeStyle=yellow
  g.beginPath();g.moveTo(57,731);g.quadraticCurveTo(272,771,564,719);g.stroke()
  g.fillStyle=green;g.beginPath();g.arc(361,1172,378,Math.PI,2*Math.PI);g.lineTo(w,h);g.lineTo(0,h);g.fill()
  for(let i=0;i<5;i++){
    leaf(g,40,1163,253+i*23,-1.97+i*.35,['#90b36b','#427750','#97ad57','#4b834b','#216043'][i])
    leaf(g,661,1163,234+i*34,-2.73+i*.32,['#99ab6c','#558a46','#96b678','#2d7046','#75a05e'][i])
  }
  g.save();g.translate(365,939);g.rotate(-.18)
  g.shadowColor='#1c27206e';g.shadowBlur=30;g.shadowOffsetY=9
  g.fillStyle='#fffcf1';g.beginPath();g.moveTo(-145,-129);g.lineTo(145,-129);g.lineTo(111,197);g.quadraticCurveTo(0,216,-111,197);g.closePath();g.fill()
  g.shadowColor='transparent';g.clip();g.drawImage(photos.front,116,0,490,699,-198,-193,402,387);g.restore()
  g.save();g.translate(365,939);g.rotate(-.18);g.fillStyle='#eeebe1';g.beginPath();g.roundRect(-148,-166,296,44,13);g.fill();g.fillStyle='#fff';g.beginPath();g.roundRect(-161,-138,322,22,8);g.fill();g.restore()
  g.fillStyle=green;g.fillRect(0,1164,w,116)
  letter(g,'#ForeMomentsThatMatter',360,1236,44,cream,629,700,'center')
 }else{
  letter(g,'Share your',45,314,123,cream,630)
  letter(g,'smile',41,508,221,yellow,622)
  letter(g,'Abadikan momen ngopimu.',360,606,43,cream,647,600,'center')
  g.fillStyle=cream;g.beginPath();g.roundRect(137,660,446,446,34);g.fill()
  qr(g,'screen',155,678,410)
  letter(g,'Pindai untuk cara ikut',360,1188,52,yellow,612,750,'center')
  letter(g,'#SipForeSmileMore',360,1250,35,cream,630,700,'center')
 }
 const bar=g.createLinearGradient(0,0,w,h);bar.addColorStop(0,'#ffffff16');bar.addColorStop(.32,'#ffffff02');bar.addColorStop(.68,'#ffffff00');bar.addColorStop(.72,'#ffffff0c');bar.addColorStop(1,'#ffffff09')
 g.fillStyle=bar;g.fillRect(0,0,w,h)
}
function Pane({pos,size,tex,order=4}){
 return <mesh position={pos} renderOrder={order}><planeGeometry args={size}/><meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false}/></mesh>
}
function Rounded({p,s,r,c}){
 const geo=useMemo(()=>new RoundedBoxGeometry(...s,4,r),[...s,r])
 return <mesh position={p} geometry={geo} castShadow receiveShadow><meshStandardMaterial color={c} roughness={.46} metalness={.2}/></mesh>
}
export function Billboard({message,activate}){
 const textures=useMemo(()=>[false,true].map(other=>map(canvas(720,1280,(g,w,h)=>brandScreen(g,w,h,other)))),[])
 return <group position={[1.27,.054,5.08]} rotation={[0,-.015,0]} onClick={e=>{if(e.delta<6){e.stopPropagation();activate?.()}}}>
   <Rounded p={[0,.04,0]} s={[1.12,.08,.628]} r={.024} c="#1a211f"/>
   <Rounded p={[0,.124,0]} s={[.84,.135,.289]} r={.029} c="#222d28"/>
   <Rounded p={[0,1.143,0]} s={[1.053,2.005,.158]} r={.045} c="#111716"/>
   <Rounded p={[0,1.168,.074]} s={[.987,1.712,.021]} r={.009} c="#4a5756"/>
   <Print art={textures[message?1:0]} p={[0,1.168,.097]} w={.936} h={1.664} unlit/>
   <Cyl p={[0,2.083,.0788]} rot={[Math.PI/2,0,0]} r={.014} h={.006} c="#253032"/>
   <B p={[.383,.231,.081]} s={[.064,.007,.005]} c="#90ffc8" e="#48f4ac" ei={2}/>
   <B p={[0,.234,.081]} s={[.128,.007,.005]} c="#697269"/>
   <pointLight position={[0,.65,.36]} distance={2.5} color={message?'#a3ffc4':'#ffd590'} intensity={.62}/>
 </group>
}
function discs(g,i){
 const w=420
 g.fillStyle='#fff8e8';g.beginPath();g.arc(w/2,w/2,204,0,Math.PI*2);g.fill()
 g.strokeStyle='#caa45f';g.lineWidth=4;g.beginPath();g.arc(210,210,190,0,7);g.stroke()
 if(!i)logo(g,57,146,306)
 else{smile(g,210,154,75);letter(g,'Fore Donut',210,306,59,C.green,331,800,'center')}
}
function vinyl(g,part){
 const t=part?'Smile More':'Sip Fore,'
 g.shadowColor='#0f271e90';g.shadowOffsetY=6;g.shadowBlur=9
 letter(g,t,450,212,part?175:201,part?C.yellow:C.cream,859,900,'center')
 g.shadowColor='transparent'
 g.strokeStyle=part?'#fff5db':'#ffc843';g.lineWidth=13;g.lineCap='round'
 g.beginPath();g.moveTo(114,274);g.quadraticCurveTo(415,part?369:228,764,271);g.stroke()
}
function fascia(g,w,h){
 g.fillStyle='#123a2e';g.fillRect(0,0,w,h)
 const brand=canvas(850,210,k=>{k.drawImage(photos.logo,18,21,209,69,5,6,805,202);k.globalCompositeOperation='source-in';k.fillStyle='#fff9e4';k.fillRect(0,0,850,210)})
 g.drawImage(brand,0,-9,w,h+21)
}
export function Windows(){
 const t=useMemo(()=>({
  sign:map(canvas(820,203,fascia)),
  logos:[0,1].map(i=>map(canvas(420,420,g=>discs(g,i)))),
  lyrics:[0,1].map(i=>map(canvas(900,360,g=>vinyl(g,i)))),
  smile:map(canvas(460,460,g=>smile(g,230,230,218))),
  invitation:map(canvas(660,292,g=>{g.fillStyle='#114334';g.beginPath();g.roundRect(0,0,660,292,85);g.fill();letter(g,'MASUK',330,128,104,C.cream,555,800,'center');letter(g,'Selamat datang',330,225,61,C.lime,567,600,'center')}))
 }),[])
 return <group>
  <Rounded p={[-2.34,3.269,4.24]} s={[2.08,.482,.12]} c="#0f372d" r={.054}/>
  <Print art={t.sign} w={1.786} h={.431} p={[-2.34,3.269,4.301]} unlit/>
  {[-5.24,-3.74].map((x,i)=><Pane key={x} pos={[x,1.75,4.029]} size={[1.02,1.02]} tex={t.logos[i]} />)}
  {[-2.25,-.75].map((x,i)=><Pane key={x} pos={[x,1.73,4.03]} size={[1.39,.614]} tex={t.lyrics[i]} />)}
  <Pane pos={[.418,1.83,4.034]} size={[.568,.568]} tex={t.smile}/>
  <Pane pos={[5.218,2.04,4.035]} size={[1.11,.492]} tex={t.invitation}/>
  {[-5.985,-4.5,-3,-1.5,0,1.5,4.5].map((x,i)=><group key={x}>
    <B p={[x+(i===5?.53:.75),.944,4.029]} s={[i===5?.99:1.41,.024,.006]} c="#ecd7bb" e="#ead8ac" ei={.48}/>
  </group>)}
 </group>
}
export function Twilight(){
 const sky=useMemo(()=>map(canvas(128,1024,(g,w,h)=>{
  const ramp=g.createLinearGradient(0,0,0,h)
  for(const [v,c] of [[0,'#081a29'],[.36,'#0c2635'],[.462,'#122f40'],[.516,'#403e47'],[.65,'#1e3430'],[1,'#1b3028']])ramp.addColorStop(v,c)
  g.fillStyle=ramp;g.fillRect(0,0,w,h)
 })),[])
 return <>
   <mesh><sphereGeometry args={[102,44,44]}/><meshBasicMaterial map={sky} side={DoubleSide} toneMapped={false}/></mesh>
   <hemisphereLight color="#d4e1ef" groundColor="#c0996e" intensity={.62}/>
   <directionalLight position={[-9,10,7]} color="#ffeacd" intensity={.73}/>
   {[.0,3.5].map(y=><group key={y} position={[0,y,0]}>
    {[-4,0,4].map((x,i)=><pointLight key={i} position={[x,2.84,1.7]} intensity={10.7} distance={5.46} decay={1.75} color="#ffce89"/>)}
    {[-3,2].map((x,i)=><pointLight key={i} position={[x,2.48,-2.55]} intensity={8.4} distance={5.9} decay={1.75} color="#ffd8a2"/>)}
   </group>)}
   {[-4.1,-.4,3.54].map(x=><pointLight key={x} position={[x,2.59,4.965]} intensity={4.38} distance={5.1} decay={1.5} color="#ffc679"/>)}
 </>
}
