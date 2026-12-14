import React, {useMemo,useEffect} from 'react'
import * as T from 'three'
import logo from './fore.png'
import poster from './poster.jpg'
import front from './cupFront.png'
import back from './cupBack.png'
import codes from './qr.json'

export {logo,codes}
const files = {logo, poster, front, back}
export const photos = {}
export const prints = {}
export const C = { green:'#0e5039', jade:'#32764d', sage:'#b8d4a0', lime:'#d9e8b7', yellow:'#ffcc45', mocha:'#473223', cream:'#fff6e5', ink:'#202b24' }
export function canvas(w,h,paint) {
  const a=document.createElement('canvas')
  a.width=w; a.height=h
  const g=a.getContext('2d')
  paint(g,w,h)
  return a
}
export function map(c) {
  let t=new T.CanvasTexture(c)
  t.colorSpace=T.SRGBColorSpace
  t.anisotropy=8
  return t
}
export function say(g,s,x,y,size,color,align='center',family='"Segoe UI", Arial, sans-serif',w=900,max) {
  g.font=w+' '+size+'px '+family
  g.fillStyle=color; g.textAlign=align;g.textBaseline='alphabetic'
  if(max) g.fillText(s,x,y,max)
  else g.fillText(s,x,y)
}
function box(g,x,y,w,h,r,c){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
export function smile(g,x,y,r,tilt=-.2){
  g.save();g.translate(x,y);g.rotate(tilt);g.scale(r,r)
  g.fillStyle=C.yellow;g.beginPath();g.arc(0,0,1,0,Math.PI*2);g.fill()
  g.fillStyle=C.ink
  for(const a of [-1,1]){g.beginPath();g.ellipse(.307*a,-.26,.092,.17,0,0,7);g.fill()}
  g.beginPath();g.arc(0,.0,.58,.29,Math.PI-.29)
  g.strokeStyle=C.ink;g.lineCap='round';g.lineWidth=.102;g.stroke();g.restore()
}
export function qr(g,name,x,y,w) {
  const m=codes[name].bits
  g.fillStyle='#fff';g.fillRect(x,y,w,w);g.fillStyle='#103b29'
  const at=i=>Math.round(i*w/m.length)
  m.forEach((row,j)=>[...row].forEach((v,i)=>{if(v==='1')g.fillRect(x+at(i),y+at(j),at(i+1)-at(i),at(j+1)-at(j))}))
}
function tent(g,w,h) {
  const {green,mocha,yellow,cream}=C
  g.fillStyle=cream;g.fillRect(0,0,w,h)
  g.drawImage(photos.logo,29,5,268,128)
  box(g,467,42,284,68,34,green)
  say(g,'18–28 OKT',609,89,35,cream,'center','Arial',700)
  say(g,'Share your',51,244,127,green,'left',undefined,900,697)
  say(g,'smile',46,406,186,green,'left',undefined,900,538)
  smile(g,624,343,79,-.19)
  g.strokeStyle='#fcbb39';g.lineWidth=16;g.lineCap='round'
  g.beginPath();g.moveTo(55,446);g.quadraticCurveTo(295,412,490,450);g.stroke()
  say(g,'Momen apa yang bikin',54,544,49,mocha,'left',undefined,700)
  say(g,'kamu senyum hari ini?',54,604,49,mocha,'left',undefined,700)
  box(g,0,677,800,460,0,green);qr(g,'tent',52,737,294)
  say(g,'Pindai QR',384,809,64,yellow,'left')
  say(g,'untuk lihat',384,873,51,cream,'left',undefined,600)
  say(g,'cara ikut.',384,936,51,cream,'left',undefined,600)
  say(g,'#SipForeSmileMore',384,1015,35,cream,'left',undefined,700)
}
function backArt(g,w,h){
  g.fillStyle=C.green;g.fillRect(0,0,w,h)
  smile(g,400,184,93)
  ;['Foto atau rekam','momenmu.','Unggah ke IG','atau TikTok.'].forEach((s,i)=>say(g,s,400,410+i*90,78,i<2?C.cream:C.yellow))
  say(g,'Tandai akun resmi Fore',400,825,51,C.cream)
  say(g,'#SipForeSmileMore',400,950,47,C.lime)
  say(g,'#ForeMomentsThatMatter',400,1020,47,C.lime)
}
function arch(g,w,h) {
  g.fillStyle=C.green;g.fillRect(0,0,w,h)
  g.lineWidth=6;g.strokeStyle='#8bbc7c';g.beginPath();g.arc(780,780,720,Math.PI,0);g.lineTo(1500,h);g.moveTo(60,780);g.lineTo(60,h);g.stroke()
  say(g,'Sip Fore,',745,389,229,C.cream,'center',undefined,900,1223)
  say(g,'Smile More',768,637,245,C.yellow,'center',undefined,900,1320)
  g.lineCap='round';g.strokeStyle='#fece55';g.lineWidth=16
  g.beginPath();g.moveTo(477,713);g.bezierCurveTo(714,761,922,724,1088,687);g.stroke()
  for(let j=0;j<2;j++){
    g.save();if(j){g.translate(1560,0);g.scale(-1,1)}
    for(let i=0;i<9;i++){
      g.fillStyle=['#206347','#358054','#619659'][i%3]
      g.beginPath();g.ellipse(88+(i*117)%375,870+i*102,64,201,.44+i%3*.58,0,6.29);g.fill()
    }
    g.restore()
  }
}
export function skin(person) {
  // Project the two original views back onto opposite halves of a tapered paper cup.
  // The cylindrical UV coordinates are computed by Sleeve in Display.jsx.
  const a=canvas(1444,700,(g,w,h)=>{
    g.fillStyle='#b7b78c';g.fillRect(0,0,w,h)
    g.drawImage(photos.front,0,0)
    g.drawImage(photos.back,722,0)
    say(g,person||' ',1108,383,44,'#233b27','center','"Segoe Print", Georgia, serif',700,146)
    const stencil=canvas(490,490,ctx=>qr(ctx,'cup',0,0,490))
    g.imageSmoothingEnabled=false
    g.save();g.transform(1,-.065,-.038,1,430,462)
    g.drawImage(stencil,0,0,66,101);g.restore()
  })
  return map(a)
}
export const prep=Promise.all(Object.entries(files).map(async ([name,url])=>{
 const im=new Image();im.src=url;await im.decode();photos[name]=im
})).then(()=>{
 for(const k of ['logo','poster']) {let t=new T.Texture(photos[k]);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;prints[k]=t}
 prints.tent=map(canvas(800,1135,tent))
 prints.tentBack=map(canvas(800,1135,backArt))
 prints.arch=map(canvas(1560,1640,arch))
 prints.shadow=map(canvas(256,256,(g)=>{
   const grad=g.createRadialGradient(128,128,2,128,128,128)
   grad.addColorStop(0,'rgba(52,28,11,.88)');grad.addColorStop(.46,'rgba(68,33,13,.62)');grad.addColorStop(.72,'rgba(76,47,18,.26)');grad.addColorStop(1,'rgba(77,35,15,0)')
   g.fillStyle=grad;g.fillRect(0,0,256,256)
 }))
 prints.tag=map(canvas(1640,150,(g,w,h)=>{
  g.fillStyle=C.green;g.fillRect(0,0,w,h);say(g,'#ForeMomentsThatMatter',w/2,108,98,C.cream)
 }))
 prints.label=map(canvas(1180,224,(g,w,h)=>{
   g.fillStyle=C.cream;g.fillRect(0,0,w,h)
   say(g,'Foto gelasmu di sini',w/2,155,107,C.green)
 }))
 prints.strip=map(canvas(1200,220,(g,w,h)=>{
   g.fillStyle=C.green;g.fillRect(0,0,w,h)
   say(g,'Sip Fore, Smile More',w/2,153,110,C.cream)
 }))
})
export function Print({art,p=[0,0,0],rot,w,h,unlit=false}){
 const M=unlit?'meshBasicMaterial':'meshStandardMaterial'
 return <mesh position={p} rotation={rot} receiveShadow><planeGeometry args={[w,h]}/><M map={prints[art]||art} transparent={art==='logo'||typeof art!=='string'} toneMapped={false} polygonOffset polygonOffsetFactor={-1}/></mesh>
}
export function Text({position,rotation,fontSize=.1,color='#213128',maxWidth,anchorY,children}){
 const str=String(children).trim()
 const {a,mult}=useMemo(()=>{
  const rows=str.split('\n'),mw=Math.max(...rows.map(x=>x.length))
  const w=Math.max(148,mw*43+18),h=rows.length*82
  const c=canvas(w,h,(g)=>rows.forEach((s,i)=>say(g,s,w/2,63+82*i,64,color,'center','Arial',700,w-8)))
  return {a:map(c),mult:w/h}
 },[str,color])
 useEffect(()=>()=>a.dispose(),[a])
 const h=fontSize*1.28*str.split('\n').length
 return <group position={position} rotation={rotation}><Print art={a} p={[0,anchorY==='top'?-h/2:0,0]} w={Math.min(maxWidth||1e4,h*mult)} h={h} unlit/></group>
}
export function Edges({color}) {
 const ref=React.useRef()
 React.useLayoutEffect(()=>{const el=ref.current;const geo=new T.EdgesGeometry(el.parent.geometry);el.geometry=geo;return ()=>geo.dispose()},[])
 return <lineSegments ref={ref}><lineBasicMaterial color={color}/></lineSegments>
}
