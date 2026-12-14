import React,{useRef,useState,useEffect,useLayoutEffect,useMemo} from 'react'
import {createRoot} from 'react-dom/client'
import {Canvas,useFrame,useThree} from '@react-three/fiber'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import * as T from 'three'
import {prep,logo,codes,canvas,qr} from './Print'
import {Display,InStore,Gallery,counter} from './Display'
import Building from './Building'
import {Twilight} from './Frontage'
import Floor1 from './Floor1Interior'
import Floor2 from './Floor2Interior'
import './style.css'

const options=new URLSearchParams(location.search)
const print=options.has('render')
const wanted=Number(options.get('render')||0)
const active=Number.isInteger(wanted)&&wanted>=0&&wanted<12?wanted:0
const steps=[
 {tab:'Display',label:'Konsep POP',title:'Sip Fore,\nSmile More',info:'Tulis namamu di gelas, lalu coba kedua sisinya di atas podium. Panel senyum menjadi latar foto saat kamu mengambil kopi.',caption:'Panggung foto di konter pengambilan',spec:'56 × 24,8 cm  ·  Kayu dan akrilik'},
 {tab:'Billboard',label:'01  /  Pintu masuk',title:'Billboard digital',info:'Layar di samping pintu menampilkan dua pesan bergantian. Slogan menyapa pengunjung, lalu kode QR mengajak mereka berbagi momen bersama Fore.',caption:'Ketuk layar untuk mengganti pesan',spec:'Layar vertikal 9 : 16  ·  Dudukan berdiri'},
 {tab:'Kasir',label:'02  /  Kasir',title:'Table tent A5',info:'Sambil menunggu pesanan, pelanggan bisa memindai QR untuk melihat cara ikut Share Your Smile. Di sisi belakang ada langkah untuk mengunggah foto atau video.',caption:'Kartu dua sisi di dekat mesin kasir',spec:'14,8 × 21 cm  ·  Akrilik dan kayu'},
 {tab:'Ambil kopi',label:'03  /  Ambil kopi',title:'Gelas personal',info:'Satu sisi menampilkan pesan kampanye, sisi lainnya memuat nama pelanggan. Foto gelas di depan panel senyum dan bagikan ke Instagram atau TikTok.',caption:'Detail depan dan belakang',spec:'Sleeve kertas  ·  Kolom nama dan QR'},
 {tab:'Gerai',label:'Window display',title:'Gerai Fore',info:'Tulisan di kaca menyambut pengunjung. Dari luar, lampu gantung menerangi meja kayu di kedua lantai. Ketuk billboard di dekat pintu untuk melihat ajakan kampanye.',caption:'Tampak depan gerai dua lantai',spec:'12 × 8 m  ·  Kaca, kayu dan cahaya hangat'},
]
const add=(a,b)=>a.map((v,i)=>v+b[i])
const studioPos=[.293,.349,1.052],studioAim=[0,.164,0]
const cams=[
 [studioPos,studioAim,27],
 [[1.998,1.541,9.064],[1.253,1.161,5.06],35],
 [add(counter,[-.290,.19,.425]),add(counter,[-.163,.127,.012]),37],
 [add(counter,[.24,.187,.412]),add(counter,[.097,.112,.015]),31],
 [[.035,5.53,20.45],[0,3.287,4.15],28.8],
 [[-.36,.36,1.15],[0,.158,0],27],
 [add(counter,[.314,.347,1.08]),add(counter,[.006,.163,0]),27],
 [[.17,1.753,9.29],[1.26,1.165,5.06],32],
 [add(counter,[.154,.272,.616]),add(counter,[.08,.169,.004]),38],
 [add(counter,[-.127,.157,-.405]),add(counter,[-.164,.13,.01]),38],
 [[8.9,10.1,17.9],[0,2.49,0],37],
 [[-5.5,5.42,20.96],[0,3.28,4],29.5]
]
function Camera({selected,floor,epoch,auto,halt,side}){
 const {camera,gl,size,invalidate}=useThree()
 const ctrl=useRef(null)
 useLayoutEffect(()=>{
  const c=new OrbitControls(camera,gl.domElement)
  c.enableDamping=true;c.dampingFactor=.095;c.rotateSpeed=.69;c.screenSpacePanning=true
  c.zoomSpeed=.76;c.maxPolarAngle=Math.PI*.499
  c.addEventListener('start',halt);c.addEventListener('change',invalidate);ctrl.current=c
  return ()=>{c.removeEventListener('start',halt);c.removeEventListener('change',invalidate);c.dispose()}
 },[])
 useLayoutEffect(()=>{
  const c=ctrl.current
  let [pos,target,fov]=cams[print?active:(selected===2&&side)?9:selected]
  if(selected===4&&floor==='all'&&active!==11){[pos,target,fov]=cams[10]}
  if(selected===4&&(floor==='1'||floor==='2')){
   const y=floor==='1'?0:3.5
   pos=[.1,15.3+y,13.2];target=[0,y+1,0]
  }
  const aim=new T.Vector3(...target),v=new T.Vector3(...pos).sub(aim)
  const aspect=size.width/size.height,base=[1.39,.65,.85,1.17,floor==='front'?1.68:1.55][selected]
  v.multiplyScalar(Math.max(1,base/aspect)*(selected===4&&!print?1.11:1))
  camera.position.copy(aim).add(v);camera.near=selected===4?.12:selected===1?.035:.004;camera.far=selected===4?228:108
  camera.fov=fov;camera.updateProjectionMatrix()
  c.target.copy(aim);c.minDistance=selected===4?1:.095;c.maxDistance=selected===4?Math.max(65,v.length()+5):selected===1?18:3
  c.maxPolarAngle=selected===2&&side?Math.PI*.499:Math.PI*.497
  c.enableDamping=false;c.update();c.enableDamping=true;c.saveState()
  gl.domElement.dataset.view=String(selected)
  invalidate()
 },[epoch,selected,floor,size.width,size.height,side])
 useFrame((state,dt)=>{
  const c=ctrl.current;if(!c)return
  c.autoRotate=auto;c.autoRotateSpeed=1.25
  if(auto)state.invalidate()
  c.update(Math.min(dt,.058))
 })
 return null
}
function Lighting({selected}){
 const studio=selected===0
 const large=selected===4||selected===1
 const focus=selected===1?[2,1.55,4]:selected===4?[0,1,0]:studio?[0,.10,0]:counter
 const target=useMemo(()=>{const a=new T.Object3D();a.position.set(...focus);return a},[selected])
 const r=selected===4?10:selected===1?1.92:.56
 const pos=add(focus,large?[-4,7.5,5]:[-1.12,1.82,1.74])
 return <>
  <color attach="background" args={[studio?'#f2e2c8':'#eee3cc']}/>
  <hemisphereLight color="#fffaf4" groundColor="#ffdbbd" intensity={studio?1.57:1.84}/>
  <primitive object={target}/>
  <directionalLight position={pos} color="#fff1d9" intensity={studio?1.83:1.65} target={target} castShadow
   shadow-mapSize={[print?2048:1024,print?2048:1024]} shadow-camera-near={.1} shadow-camera-far={26}
   shadow-camera-top={r} shadow-camera-bottom={-r} shadow-camera-left={-r} shadow-camera-right={r}
   shadow-bias={-.00006} shadow-normalBias={r*.00155} shadow-radius={3.1}/>
  <directionalLight position={[3,4,-3]} intensity={.95} color="#fff5d9"/>
  <directionalLight position={[2,.4,3]} intensity={.31} color="#eefaff"/>
 </>
}
function Scene({selected,person,flip,choose,floor,message,activate,...props}){
 const outside=(selected===4&&floor==='front')||selected===1
 return <>
  {outside?<Twilight/>:<Lighting key={'sun'+selected} selected={selected}/>}
  {selected===0?<><Gallery/><Display person={person} flip={flip} choose={choose} instant={print}/></>:<>
    <Building floor={outside?'all':floor} showRoof={outside}/>
    {floor!=='2'&&<><Floor1/><InStore message={message} activate={activate} person={person} flip={flip} choose={choose} instant={print}/></>}
    {(outside||floor!=='1')&&<Floor2/>}
  </>}
  <Camera selected={selected} floor={floor} {...props}/>
 </>
}
function Icon({id,size=19}){
 const p={reset:'M3 12a9 9 0 1 0 2.65-6.36L3 8m0-6v6h6',photo:'M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',expand:'M3 9V3h6 M15 3h6v6 M21 15v6h-6 M9 21H3v-6',arrow:'M4 12h16m-6-6 6 6-6 6',rotate:'M3 12c0-6 18-6 18 0 0 5-13 6-17 2m1-3-2 3 4 2M12 4v3m0 10v3',x:'M5 5l14 14M19 5 5 19',info:'M12 11v6m0-10v.5M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',play:'M6 4v16l13-8z',pause:'M8 5v14M16 5v14'}
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={p[id]}/></svg>
}
const imgQR=Object.fromEntries(['cup','tent','screen'].map(s=>[s,canvas(490,490,g=>qr(g,s,0,0,490)).toDataURL()]))
function App(){
 const entry=options.get('panduan')
 const order=[4,1,2,3,0]
 const initial=print?[0,1,2,3,4,0,2,1,3,2,4,4][active]:entry==='kasir'?2:entry==='gelas'?3:entry==='layar'?1:options.get('view')==='pop'?0:4
 const [selected,set]=useState(initial),[person,name]=useState('Nara'),[floor,level]=useState(initial===4?(active===10?'all':'front'):'1')
 const [flip,turn]=useState(false),[auto,spin]=useState(false),[epoch,reset]=useState(0)
 const [info,show]=useState(false),[side,reverse]=useState(false),[guide,open]=useState(['gelas','kasir','layar'].includes(entry)),[status,flash]=useState('')
 const [message,setMessage]=useState(active===7||entry==='layar'),[paused,pause]=useState(false)
 const outside=selected===1||(selected===4&&floor==='front')
 useEffect(()=>{
   if(print||paused||!outside||guide)return
   const id=setInterval(()=>setMessage(v=>!v),6500)
   return ()=>clearInterval(id)
 },[selected,paused,outside,guide])
 function transition(){setMessage(m=>!m);pause(true)}
 function activate(){if(selected===4)choose(1);else transition()}
 const d=selected===4&&floor!=='front'?{...steps[4],title:floor==='all'?'Denah gerai':'Lantai '+floor,info:'Amati alur pengunjung dari pintu masuk ke kasir di lantai satu. Di lantai dua, kursi dan meja kayu menghadap ke jendela lebar.',caption:'Pilih lantai melalui menu Detail',label:'Tata ruang'}:steps[selected]
 const render=useRef(null)
 function choose(i){pause(false);setMessage(false);set(i);reverse(false);level(i===4?'front':'1');spin(false);show(false);open(false);turn(false);reset(t=>t+1)}
 function restore(){pause(false);setMessage(false);spin(false);turn(false);reverse(false);reset(t=>t+1)}
 useEffect(()=>{
  const k=e=>{if(e.key==='Escape'){open(false);show(false)}
   if(e.target.tagName==='INPUT'||e.altKey||e.ctrlKey||e.metaKey||guide)return
   if(e.key==='ArrowRight'||e.key==='ArrowLeft')choose(order[(order.indexOf(selected)+(e.key==='ArrowRight'?1:4))%5])
   if(e.key==='0')restore();if(/^[1-5]$/.test(e.key))choose(order[Number(e.key)-1])
  }
  window.addEventListener('keydown',k)
  return ()=>window.removeEventListener('keydown',k)
 },[selected,guide])
 function savePhoto(){
  if(!render.current)return
  const a=document.createElement('a');a.href=render.current.domElement.toDataURL('image/png');a.download='Fore-'+d.tab.replace(' ','-')+'.png';a.click()
  flash('Gambar disimpan');setTimeout(()=>flash(''),2400)
 }
 function fullscreen(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>flash('Gunakan F11 untuk layar penuh'))}
 const cupMode=selected===0||selected===3
 return <main className={print?'clean':''}>
   <header><img src={logo} alt="Fore Coffee"/><div className="title">Sip Fore, Smile More</div>
    <div className="tools">
     <button className="icon" aria-label="Atur ulang kamera" title="Atur ulang kamera (0)" onClick={restore}><Icon id="reset"/></button>
     <button className="icon" aria-label="Simpan gambar" title="Simpan gambar" onClick={savePhoto}><Icon id="photo"/><span>Simpan PNG</span></button>
     <button className="icon" aria-label="Layar penuh" title="Layar penuh" onClick={fullscreen}><Icon id="expand"/></button>
    </div>
   </header>
   <article>
    <div className={'panel '+(info?'read':'')}>
     <button className="close mobile" onClick={()=>show(false)} aria-label="Tutup info"><Icon id="x"/></button>
     <div className="upper"><span className="dot"/> {d.label}</div><h1>{d.title}</h1>
     <p>{d.info}</p>
     <div className="spec">{d.spec}</div>
     {cupMode&&<div className="name"><label htmlFor="name">Nama di gelas</label><div><input id="name" maxLength="12" placeholder="Tulis nama" value={person} onChange={e=>name(e.target.value)}/><button title="Tukar sisi gelas" aria-label="Tukar sisi gelas" onClick={()=>turn(!flip)}><Icon id="rotate" size={22}/>Balik</button></div></div>}
     {selected===4&&<div className="levels">{[['front','Fasad'],['all','Denah'],['1','Lantai 1'],['2','Lantai 2']].map(([k,v])=><button className={floor===k?'active':''} key={k} onClick={()=>{level(k);spin(false);show(false);reset(t=>t+1)}}>{v}</button>)}</div>}
     {selected===1&&<><button className="link" onClick={transition}><Icon id="rotate"/>{message?'Tampilkan slogan':'Tampilkan QR'}</button><button className="ticker" onClick={()=>pause(!paused)}>{paused?'Lanjutkan pergantian otomatis':'Jeda pergantian otomatis'}</button></>}
     {selected===4&&<button className="link" onClick={()=>choose(1)}>Lihat billboard <Icon id="arrow" size={17}/></button>}
     {selected===2&&<button className="link" onClick={()=>reverse(!side)}><Icon id="rotate"/>{side?'Lihat sisi depan':'Lihat sisi belakang'}</button>}
     {(cupMode||selected===2||selected===1)&&<button className="link" onClick={()=>open(true)}>Cara ikut kampanye <Icon id="arrow" size={17}/></button>}
     <div className="bottom"><span>#ForeMomentsThatMatter</span></div>
    </div>
    <div className="stage">
    <div className={outside?"phoneName evening":"phoneName"}><small>{d.label}</small><strong>{d.title.replace("\n"," ")}</strong><p>{d.caption}</p></div>
    <Canvas flat dpr={print?1:[1,1.65]} shadows={{type:T.PCFShadowMap}} frameloop={(print||!auto)?'demand':'always'} camera={{near:.004,far:108,position:studioPos,fov:27}}
      gl={{antialias:true,preserveDrawingBuffer:true,alpha:false,powerPreference:'high-performance'}}
      onCreated={({gl})=>{render.current=gl;gl.domElement.setAttribute('aria-label','Model 3D interaktif Fore Coffee')}}
      fallback={<div>Aktifkan WebGL 2 di browser untuk melihat model 3D.</div>}>
      <Scene {...{selected,person,flip,choose,floor,epoch,auto,side,message,activate}} halt={()=>spin(false)}/>
    </Canvas>
    <div className="hud"><span>Seret untuk memutar · Gulir untuk memperbesar</span>
    <button className="spin" aria-pressed={auto} onClick={()=>spin(!auto)}><Icon id={auto?'pause':'play'} size={14}/>{auto?'Jeda':'Putar 360°'}</button></div>
    <button className="mobile details" onClick={()=>show(true)}><Icon id="info"/> {d.tab} · Detail</button>
    {status&&<div role="status">{status}</div>}
    </div>
   </article>
   <nav aria-label="Sudut pandang">{order.map(i=><button key={steps[i].tab} onClick={()=>choose(i)} className={i===selected?'active':''} aria-current={i===selected?'true':undefined}><b>{['✳','01','02','03','⌂'][i]}</b>{steps[i].tab}</button>)}</nav>
   {guide&&<div className="overlay" role="presentation" onClick={()=>open(false)}><div className="guide" role="dialog" aria-modal="true" aria-label="Panduan kampanye" onClick={e=>e.stopPropagation()}>
    <button className="close" onClick={()=>open(false)} autoFocus aria-label="Tutup"><Icon id="x"/></button>
    <div className="upper">Entri UGC · 18–28 Oktober</div>
    <h2>Share Your Smile</h2><p>Abadikan momen bersama Fore lewat foto atau video 30 detik. Unggah ke akun Instagram atau TikTok publik dan tandai akun resmi Fore.</p>
    <strong>#SipForeSmileMore<br/>#ForeMomentsThatMatter</strong>
    <div className="codes">{['screen','tent','cup'].map((x,i)=><figure key={x}><a href={codes[x].text} title="Buka panduan"><img alt={'QR panduan '+x} src={imgQR[x]}/></a><figcaption>{['Billboard','Kasir','Gelas'][i]}</figcaption></figure>)}</div>
    <small>Ketiga QR membuka panduan demo ini. Unggah konten melalui Instagram atau TikTok. Demo ini tidak merekam pemindaian.</small></div></div>}
 </main>
}
prep.then(()=>createRoot(document.getElementById('root')).render(<App/>)).catch(e=>{document.getElementById('root').textContent='Aset tidak dapat dimuat. '+e.message})
