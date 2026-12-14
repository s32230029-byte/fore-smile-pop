import {useEffect,useMemo,useRef} from 'react'
import { useFrame,useThree } from '@react-three/fiber'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {B,Cyl,Sph,Tor,woodTex} from './parts'
import {C,Print,prints,skin,Text} from './Print'

const pi=Math.PI
const gold='#eab04d',ivory='#fff8e8'
function Round({p,s,r=.003,c,mat,wood=false,rot}){
 const geo=useMemo(()=>new RoundedBoxGeometry(...s,3,r),[...s,r])
 return <mesh position={p} rotation={rot} geometry={geo} castShadow receiveShadow>
   <meshStandardMaterial color={wood?'white':c} map={wood?woodTex(c):null} roughness={.56} {...mat}/>
 </mesh>
}
export function Contact({p,w,d,a=.8,rot=[-pi/2,0,0]}){
 return <mesh position={p} rotation={rot} renderOrder={1}><planeGeometry args={[w,d]}/><meshBasicMaterial map={prints.shadow} opacity={a} transparent depthWrite={false} toneMapped={false}/></mesh>
}
function Line({points,r=.001,c=gold,glow=false}){
 const curve=useMemo(()=>new T.CatmullRomCurve3(points.map(x=>new T.Vector3(...x))),[JSON.stringify(points)])
 return <mesh castShadow={!glow}><tubeGeometry args={[curve,36,r,10,false]}/><meshStandardMaterial color={c} emissive={glow?c:'#000'} emissiveIntensity={glow?.55:0}/></mesh>
}
function Badge({p,r=.034,spin=.19,ry=0}){
 return <group position={p} scale={r} rotation={[0,ry,spin]}>
   <Cyl p={[0,0,0]} rot={[pi/2,0,0]} r={1.04} h={.166} c={C.mocha} seg={96}/>
   <Cyl p={[0,0,.096]} rot={[pi/2,0,0]} r={.976} h={.055} c={C.yellow} seg={96}/>
   <Tor p={[0,0,.123]} R={.96} t={.029} c={C.yellow}/>
   {[-1,1].map(i=><Sph key={i} p={[.303*i,.265,.13]} r={.104} sc={[.85,1.78,.37]} c="#281f13"/>)}
   <Line c="#281f13" points={[[-.51,-.1,.135],[-.33,-.37,.135],[0,-.48,.135],[.33,-.37,.135],[.51,-.1,.135]]} r={.059}/>
   {[-1,1].map(i=><Sph key={i} p={[.51*i,-.1,.135]} r={.062} c="#281f13"/>)}
 </group>
}
function Leaf({p=[0,0,0],h=.09,w=.022,c='#4e9257',rot=[0,0,0]}){
 const geo=useMemo(()=>{
  const v=[],idx=[]
  for(let i=0;i<=16;i++){
   const t=i/16, s=Math.sin(t*pi)**.73
   for(let j=-1;j<=1;j++)v.push(j*w*s,h*t,h*(.16*t*t+.045*s*(1-Math.abs(j))))
   if(i)for(let j=0;j<2;j++){const a=(i-1)*3+j;idx.push(a,a+1,a+4,a,a+4,a+3)}
  }
  const geom=new T.BufferGeometry()
  geom.setAttribute('position',new T.Float32BufferAttribute(v,3));geom.setIndex(idx);geom.computeVertexNormals();return geom
 },[h,w])
 return <group position={p} rotation={rot}>
  <mesh geometry={geo} castShadow receiveShadow><meshStandardMaterial side={T.DoubleSide} color={c} roughness={.5}/></mesh>
  <Line points={[[0,0,.0002],[0,h*.5,h*.085+.0002],[0,h*.88,h*.14+.0002]]} r={h*.006} c="#a2c37a"/>
 </group>
}
function Bush({p,scale=1,mirror=1}){
 return <group position={p} scale={[scale*mirror,scale,scale]}>
   {[[-.32,.108,.02,'#1b5633'],[.24,.143,.025,'#507b3b'],[1.14,.128,.021,'#80a446'],[.62,.115,.026,'#377744'],[-.49,.064,.021,'#acc563'],[.96,.085,.018,'#1a6647']].map(([angle,h,w,c],i)=>
    <Leaf key={angle} h={h} w={w} c={c} p={[0,0,i*.004]} rot={[.15*i-.33,i*.09,angle]}/>)}
   {[[0,.043,.04],[.012,.028,.041],[-.009,.024,.042]].map((q,i)=><Sph key={i} p={q} r={.0108} c={i===1?'#b54322':'#df652d'}/>)}
 </group>
}
function Bean({p,angle=0,size=1}){
 return <group position={p} rotation={[0,angle,0]} scale={size}>
   <Contact p={[0,.0002,0]} w={.016} d={.025} a={.83}/>
   {[-1,1].map(k=><Sph key={k} p={[k*.00195,.0029,0]} r={.003} sc={[.91,.95,2.32]} rot={[0,.04*k,.13*k]} c={k<0?'#633d26':'#533321'} rg={.51}/>)}
   <Line r={.00029} c="#d59a60" points={[[0,.003,-.006],[.00041,.0051,-.002],[0,.0051,.0015],[-.00032,.003,.006]]}/>
 </group>
}
function Sleeve({material}){
 const geometry=useMemo(()=>{
  // Use independent UV seams for each half-shell.
  const halves=[true,false].map(f=>{
   const m=new T.CylinderGeometry(.0434,.0298,.105,96,18,true,f?-pi/2:pi/2,pi)
   const uv=m.attributes.uv
   for(let j=0;j<uv.count;j++){
    const t=uv.getX(j),u=Math.sin((t-.5)*pi),v=uv.getY(j)
    const px=(f?385:1106)+u*(116+59*v)
    const py=(f?567:610)-v*(f?429:430)-u*u*(1-v)*12
    uv.setXY(j,px/1444,1-py/700)
   }
   return m
  })

  return halves
 },[])
 return <group position={[0,.061,0]}>{geometry.map((g,i)=><mesh key={i} geometry={g} castShadow receiveShadow>
   <meshStandardMaterial map={material} roughness={.83} emissiveMap={material} emissive={'#fff9ea'} emissiveIntensity={.10}/>
 </mesh>)}</group>
}
function Cup({p,angle,material,flip=false,instant=false,onClick}){
 const ref=useRef(null)
 const invalidate=useThree(s=>s.invalidate)
 const goal=angle+(flip?pi:0)
 useFrame((_,dt)=>{if(ref.current){const v=ref.current.rotation.y;if(Math.abs(goal-v)>.0001){ref.current.rotation.y=instant?goal:T.MathUtils.damp(v,goal,10,Math.min(dt,.07));invalidate()}}})
 return <group position={p} onClick={onClick}>
   <Contact p={[0,.0003,0]} w={.115} d={.112} a={.7}/>
   <Contact p={[0,.0004,0]} w={.081} d={.08} a={.96}/>
   <group ref={ref} rotation={[0,instant?goal:angle,0]}>
     <Cyl p={[0,.0578,0]} r={.028} rtop={.0428} h={.1152} seg={96} c="#fff7e2"/>
     <Tor p={[0,.0013,0]} R={.0268} t={.0013} rot={[pi/2,0,0]} c="#e4d5bd"/>
     <Sleeve material={material}/>
     <Cyl p={[0,.115,0]} r={.0457} rtop={.0449} h={.0038} c="#fffaf2" seg={96}/>
     <Tor p={[0,.1138,0]} R={.045} t={.0012} rot={[pi/2,0,0]} c="#f9f4ee"/>
     <Cyl p={[0,.118,0]} r={.0438} rtop={.0428} h={.0037} c="#fffef9" seg={96}/>
     <Cyl p={[0,.1242,0]} r={.0394} rtop={.0373} h={.009} c="#fefaf7" seg={96}/>
     <Tor p={[0,.1286,0]} R={.0356} t={.0017} rot={[pi/2,0,0]} c="#fffdf8"/>
     <Cyl p={[0,.128,0]} r={.0337} h={.0018} c="#f1ede7" seg={96}/>
     <Tor p={[0,.129,0]} R={.0254} t={.0009} rot={[pi/2,0,0]} c="#fbf8f4"/>
     <Sph p={[0,.129,.031]} r={.0033} sc={[2.3,.19,.67]} c="#594939"/>
     <Sph p={[0,.129,-.021]} r={.00095} sc={[1,.23,1]} c="#644e40"/>
   </group>
 </group>
}
function Arch(){
 const a=useMemo(()=>{
  const s=new T.Shape(), r=.156,h=.328
  s.moveTo(-r,0);s.lineTo(-r,h-r);s.absarc(0,h-r,r,pi,0,true);s.lineTo(r,0);s.closePath()
  const geo=new T.ExtrudeGeometry(s,{depth:.009,bevelEnabled:true,bevelSize:.0018,bevelThickness:.0018,bevelSegments:4,curveSegments:72})
  const uv=geo.attributes.uv,v=geo.attributes.position
  for(let j=0;j<v.count;j++)uv.setXY(j,.5+v.getX(j)/(.312),v.getY(j)/.328)
  return geo
 },[])
 const path=[[-.163,.002,0],[-.163,.172,0],...Array.from({length:33},(_,i)=>[-Math.cos(pi*i/32)*.163,.172+Math.sin(pi*i/32)*.163,0]),[.163,.002,0]]
 return <group position={[.084,.023,-.093]}>
  <Line points={path} c="#ffc350" r={.0049} glow/>
  <mesh geometry={a} castShadow receiveShadow><meshStandardMaterial attach="material-0" map={prints.arch} roughness={.64}/><meshStandardMaterial attach="material-1" color="#1d6347"/></mesh>
  <Line points={[[.092,.259,.003],[.107,.27,.007],[.131,.278,.009]]} r={.005} c="#b67718"/><Badge p={[.131,.278,.016]} r={.031}/>
  <Bush p={[.133,.002,.030]} scale={.78} mirror={-1}/>
  <Bush p={[-.117,.002,.033]} scale={.72}/>
 </group>
}
function Tent({onClick}){
 const h=.21,w=.148,t=.14
 return <group position={[-.167,.023,.009]} rotation={[0,.12,0]} onClick={onClick}>
   <Contact p={[0,.0006,0]} w={.284} d={.119} a={.82}/>
   <Round p={[0,.008,0]} s={[.174,.016,.073]} r={.0047} c="#be8652" wood/>
   <Round p={[0,.0065,.0368]} s={[.156,.0014,.0008]} c={gold}/>
   <group position={[0,.014+h/2*Math.cos(t),-.002]} rotation={[-t,0,0]}>
     <Round p={[0,0,0]} s={[w+.006,.218,.0045]} r={.0017} c="#e0f5de" mat={{transparent:true,opacity:.72}}/>
     <Print art="tent" p={[0,0,.00237]} w={w} h={h}/>
     <Print art="tentBack" p={[0,0,-.00237]} rot={[0,pi,0]} w={w} h={h}/>
   </group>
 </group>
}
export function Display({person='Nara',flip=false,instant=false,variant='set',choose}){
 const mat=useMemo(()=>skin(person),[person])
 useEffect(()=>()=>mat.dispose(),[mat])
 function select(i){return e=>{if(e.delta>5)return;e.stopPropagation();choose?.(i)}}
 return <group>
   <Contact p={[0,.00024,0]} w={.877} d={.459} a={.65}/>
   <Round p={[0,.004,0]} s={[.545,.008,.228]} r={.0037} c="#38261d"/>
   <Round p={[0,.014,0]} s={[.56,.018,.248]} r={.005} c="#bd8a5d" wood/>
   <Round p={[0,.012,.124]} s={[.538,.002,.00054]} c={C.yellow}/>
   <Arch/>
   <Tent onClick={select(2)}/>
   <group onClick={select(3)}>
    <Cyl p={[.046,.047,-.001]} r={.076} h={.048} c={C.green} seg={96}/>
    <Cyl p={[.046,.071,-.001]} r={.0765} h={.004} c={C.yellow} seg={96}/>
    <Cyl p={[.046,.074,-.001]} r={.075} h={.003} c={ivory} seg={96}/>
    <Cyl p={[.165,.035,.044]} r={.062} h={.024} c="#b8cb79" seg={96}/>
    <Cyl p={[.165,.048,.044]} r={.063} h={.0035} c="#f9e2a5" seg={96}/>
    <Cup p={[.046,.0756,-.001]} angle={.107} material={mat} flip={flip} instant={instant}/>
    <Cup p={[.165,.050,.044]} angle={pi+.21} material={mat} flip={flip} instant={instant}/>
    <Round p={[.071,.029,.118]} s={[.239,.022,.008]} c={C.green}/>
    <Print art="tag" p={[.071,.029,.12221]} w={.236} h={.02157}/>
    <Badge p={[-.031,.061,.065]} r={.035} spin={-.29} ry={.14}/>
    <Bush p={[.25,.023,.043]} scale={.384} mirror={1}/>
   </group>
   {[[-.082,.078,1],[-.069,.087,1.9],[-.057,.067,-.17],[.213,.091,-.7],[.226,.099,.76],[.199,.099,1.4],[-.093,.067,1.3]].map(([x,z,a],i)=><Bean key={i} p={[x,.0233,z]} angle={a}/>)}
 </group>
}
export function Gallery(){
 return <group>
   <mesh position={[0,-.11,0]} rotation={[-pi/2,0,0]} receiveShadow><planeGeometry args={[130,130]}/><meshBasicMaterial color="#f2e2c8"/></mesh>
   <Contact p={[.055,-.109,0]} w={1.08} d={.728} a={.52}/>
   <Cyl p={[0,-.052,0]} r={.428} h={.103} c="#d79962" seg={150}/>
   <mesh position={[0,0,0]} rotation={[-pi/2,0,0]} receiveShadow><circleGeometry args={[.4275,150]}/><meshStandardMaterial color="#f2dbb7"/></mesh>
   <Tor p={[0,-.006,0]} rot={[pi/2,0,0]} R={.427} t={.0059} c="#edcd92"/>
   {[[.297,.091,1],[.244,.156,.81],[.277,.143,-.55],[.139,.185,-1.12],[-.243,.155,.11],[-.236,.17,1.31],[-.222,.151,2.66],[-.298,.068,1.1],[-.122,.173,-.71],[-.103,.169,.19]].map(([x,z,a],i)=><Bean key={i} p={[x,.00042,z]} angle={a} size={1.33}/>)}
 </group>
}
export function EntrancePoster({choose}){
 return <group>
  <group position={[2.033,1.554,4.045]} onClick={e=>{if(e.delta<6){e.stopPropagation();choose?.(1)}}}>
   <Contact p={[0,0,-.019]} w={.53} d={.73} a={.55} rot={[0,0,0]}/>
   <Round p={[0,0,-.009]} s={[.321,.452,.014]} r={.003} c={C.green}/>
   <Print art="poster" w={.297} h={.42} unlit/>
   {[-1,1].map(k=><group key={k}>
    <Round p={[0,k*.22,.002]} s={[.331,.017,.012]} c="#b0814e" wood/>
    {[-1,1].map(j=><Cyl key={j} p={[j*.14,k*.22,.009]} rot={[pi/2,0,0]} r={.0038} h={.003} c={gold}/>)}
   </group>)}
   <Line points={[[-.137,.229,0],[0,.357,0],[.137,.229,0]]} c="#665034" r={.0025}/>
   <Cyl p={[0,.355,-.012]} rot={[pi/2,0,0]} r={.009} h={.042} c="#ad7926"/>
   <Round p={[0,-.275,-.005]} s={[.317,.058,.006]} c={C.green}/>
   <Print art="strip" w={.316} h={.0579} p={[0,-.275,0]}/>
  </group>
  <group position={[1.168,.05,4.315]}>
   <Cyl p={[0,.271,0]} r={.204} rtop={.27} h={.54} c="#e9d7b6" seg={60}/>
   <Cyl p={[0,.544,0]} r={.249} h={.012} c="#5f422c"/>
   <Bush p={[0,.51,0]} scale={7}/><Bush p={[0,.52,-.09]} scale={8.2} mirror={-1}/>
  </group>
 </group>
}
export const counter=[2.54,1.0303,-2.938]
export function InStore({choose,...props}){
 return <>
  <EntrancePoster choose={choose}/>
  <group position={counter}><Display choose={choose} {...props}/></group>
  <group position={[2.54,.814,-2.733]}>
   <Round p={[0,0,0]} s={[1.1,.206,.034]} r={.012} c={C.cream}/>
   <Print art="label" p={[0,0,.018]} w={1.06} h={.202}/>
  </group>
 </>
}
