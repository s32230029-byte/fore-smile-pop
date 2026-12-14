import { Edges } from './Print'
import * as THREE from 'three'

let randomSeed = 22393
const nextRandom = () => ((randomSeed = (randomSeed * 16807) % 2147483647) / 2147483647)
const cache = {}
function tex(key, draw, size = 256, repeat) {
  if (cache[key]) return cache[key]
  const c = document.createElement('canvas')
  c.width = c.height = size
  draw(c.getContext('2d'), size)
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.colorSpace = THREE.SRGBColorSpace
  if (repeat) t.repeat.set(repeat[0], repeat[1])
  cache[key] = t
  return t
}

export const woodTex = (base) =>
  tex('w' + base, (g, n) => {
    g.fillStyle = base
    g.fillRect(0, 0, n, n)
    for (let i = 0; i < 70; i++) {
      g.strokeStyle = `rgba(40,20,5,${0.04 + nextRandom() * 0.1})`
      g.lineWidth = 1 + nextRandom() * 2
      const y = nextRandom() * n
      g.beginPath()
      g.moveTo(0, y)
      g.bezierCurveTo(n * 0.3, y + nextRandom() * 10 - 5, n * 0.7, y + nextRandom() * 10 - 5, n, y)
      g.stroke()
    }
  })

export const pegTex = () =>
  tex('peg', (g, n) => {
    g.fillStyle = '#f4f4f2'
    g.fillRect(0, 0, n, n)
    g.fillStyle = '#b3b3b0'
    for (let x = 16; x < n; x += 32)
      for (let y = 16; y < n; y += 32) {
        g.beginPath()
        g.arc(x, y, 4, 0, 7)
        g.fill()
      }
  }, 256, [6, 6])

function Mat({ c = '#ffffff', rg = 0.7, m = 0, wood, map, e, ei = 1, o = 1 }) {
  const mp = wood ? woodTex(c) : map
  return (
    <meshStandardMaterial
      color={mp ? '#ffffff' : c} map={mp || null} roughness={rg} metalness={m}
      emissive={e || '#000000'} emissiveIntensity={e ? ei : 0}
      transparent={o < 1} opacity={o}
    />
  )
}

export function B({ p = [0, 0, 0], s = [1, 1, 1], rot, ...mat }) {
  return (
    <mesh position={p} rotation={rot} castShadow receiveShadow>
      <boxGeometry args={s} />
      <Mat {...mat} />
    </mesh>
  )
}

// r = radius bawah, rtop = radius atas
export function Cyl({ p = [0, 0, 0], r = 0.1, rtop, h = 1, rot, seg = 24, ...mat }) {
  return (
    <mesh position={p} rotation={rot} castShadow receiveShadow>
      <cylinderGeometry args={[rtop ?? r, r, h, seg]} />
      <Mat {...mat} />
    </mesh>
  )
}

export function Sph({ p = [0, 0, 0], r = 0.1, sc = [1, 1, 1], rot, ...mat }) {
  return (
    <mesh position={p} scale={sc} rotation={rot} castShadow receiveShadow>
      <sphereGeometry args={[r, 20, 16]} />
      <Mat {...mat} />
    </mesh>
  )
}

export function Tor({ p = [0, 0, 0], R = 0.1, t = 0.03, sc = [1, 1, 1], rot, ...mat }) {
  return (
    <mesh position={p} scale={sc} rotation={rot} castShadow receiveShadow>
      <torusGeometry args={[R, t, 14, 32]} />
      <Mat {...mat} />
    </mesh>
  )
}

export const GlassMat = ({ op = 0.2 }) => (
  <meshPhysicalMaterial color="#dff0f5" transparent opacity={op} roughness={0.05} side={THREE.DoubleSide} depthWrite={false} />
)

export function GlassBox({ p, s, op = 0.15 }) {
  return (
    <mesh position={p}>
      <boxGeometry args={s} />
      <GlassMat op={op} />
      <Edges color="#2b2b2b" />
    </mesh>
  )
}

const METAL = { c: '#2b2b2b', m: 0.8, rg: 0.4 }

export function Chair({ p = [0, 0, 0], ry = 0, c = '#b98a5a', seat = '#d8c9a8' }) {
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <B p={[0, 0.44, 0]} s={[0.42, 0.04, 0.42]} wood c={c} />
      <B p={[0, 0.47, 0]} s={[0.38, 0.04, 0.38]} c={seat} rg={0.95} />
      {[[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]].map(([x, z], i) => (
        <Cyl key={i} p={[x, 0.21, z]} r={0.02} rtop={0.015} h={0.42} seg={8} {...METAL} />
      ))}
      <Cyl p={[-0.17, 0.66, -0.19]} r={0.018} h={0.4} seg={8} {...METAL} />
      <Cyl p={[0.17, 0.66, -0.19]} r={0.018} h={0.4} seg={8} {...METAL} />
      <B p={[0, 0.72, -0.2]} s={[0.4, 0.14, 0.03]} wood c={c} />
      <B p={[0, 0.58, -0.2]} s={[0.38, 0.08, 0.02]} wood c={c} />
    </group>
  )
}

export function RoundTable({ p, r = 0.45, seats = 4, a0 = Math.PI / 4 }) {
  const d = r + 0.28
  const chairs = Array.from({ length: seats }, (_, k) => {
    const a = a0 + (k * 2 * Math.PI) / seats
    const dx = Math.sin(a) * d
    const dz = Math.cos(a) * d
    return { dx, dz, ry: Math.atan2(-dx, -dz) }
  })
  return (
    <group position={p}>
      <Cyl p={[0, 0.74, 0]} r={r} h={0.04} wood c="#b88a5a" rg={0.55} />
      <Cyl p={[0, 0.4, 0]} r={0.035} h={0.68} {...METAL} />
      <Cyl p={[0, 0.02, 0]} r={r * 0.55} h={0.03} {...METAL} />
      {chairs.map((ch, i) => <Chair key={i} p={[ch.dx, 0, ch.dz]} ry={ch.ry} />)}
    </group>
  )
}

// top = tinggi plafon (lokal) tempat kabel digantung
export function Pendant({ p, top = 3.35 }) {
  const len = top - p[1]
  return (
    <group position={p}>
      <Cyl p={[0, len / 2, 0]} r={0.008} h={len} seg={8} c="#222222" />
      {/* kap lampu melebar ke bawah, sumbu tetap tegak */}
      <Cyl p={[0, -0.015, 0]} r={0.22} rtop={0.055} h={0.24} c="#1d1d1f" rg={0.38} m={0.55} />
      <mesh position={[0, -0.14, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.19, 32]} />
        <meshBasicMaterial color="#ffe0ad" side={2} />
      </mesh>
      <Sph p={[0, -0.16, 0]} r={0.044} c="#fff3d6" e="#ffb55a" ei={5} />
    </group>
  )
}

const GLAZE = ['#f48fb1', '#6d3a1f', '#fff3d6', '#b9d1ad']

export function Pastry({ kind = 'donut', p = [0, 0, 0], i = 0 }) {
  return (
    <group position={p} rotation={[0, i * 0.5, 0]}>
      {kind === 'donut' && (
        <>
          <Tor p={[0, 0.032, 0]} R={0.06} t={0.03} rot={[Math.PI / 2, 0, 0]} c="#d9a066" />
          <Tor p={[0, 0.045, 0]} R={0.06} t={0.028} sc={[1, 1, 0.6]} rot={[Math.PI / 2, 0, 0]} c={GLAZE[i % 4]} rg={0.3} />
        </>
      )}
      {kind === 'croissant' && <Sph p={[0, 0.05, 0]} r={0.07} sc={[1.5, 0.7, 0.9]} c="#c98a3d" rg={0.6} />}
      {kind === 'muffin' && (
        <>
          <Cyl p={[0, 0.03, 0]} r={0.04} rtop={0.055} h={0.06} c="#e8d7b8" />
          <Sph p={[0, 0.075, 0]} r={0.062} sc={[1, 0.7, 1]} c="#6b3f24" />
        </>
      )}
      {kind === 'bread' && <Sph p={[0, 0.06, 0]} r={0.1} sc={[1.4, 0.6, 0.8]} c="#d2a15b" rg={0.8} />}
    </group>
  )
}