import { useRef, useMemo, useLayoutEffect } from 'react'
import * as THREE from 'three'
import { Text } from './Print'
import { B, Cyl, Sph, Tor, Chair, RoundTable, Pendant } from './parts'
import { DIM } from './sceneConfig'


const METAL = { c: '#2b2b2b', m: 0.8, rg: 0.4 }
const CEIL = 3.25 // tinggi plafon lokal lantai 2

/* ---------- BUKU (instancing: ratusan buku = 1 draw call) ---------- */
const BCOL = ['#8b2e2e', '#2f5d50', '#c9a24a', '#3d5a80', '#6b4a30', '#d9d2c0', '#7a3b69', '#a65c32']

function Books({ p = [0, 0, 0], len = 1, depth = 0.22, seed = 0, rot, maxH = 0.3 }) {
  const ref = useRef()
  const data = useMemo(() => {
    const arr = []
    let x = 0, i = 0
    while (i < 500) {
      const r1 = Math.abs((Math.sin((i + 1) * 12.9898 + seed * 78.233) * 43758.5453) % 1)
      const r2 = Math.abs((Math.sin((i + 3) * 4.1414 + seed * 9.31) * 24634.6345) % 1)
      const w = 0.025 + r1 * 0.03
      if (x + w > len) break
      arr.push({ x: x + w / 2 - len / 2, w, h: maxH * (0.65 + r2 * 0.35), c: BCOL[(i * 3 + seed) % BCOL.length] })
      x += w + 0.003
      i++
    }
    return arr
  }, [len, seed, maxH])

  useLayoutEffect(() => {
    if (!ref.current) return
    const m = new THREE.Matrix4()
    const col = new THREE.Color()
    data.forEach((b, i) => {
      m.compose(new THREE.Vector3(b.x, b.h / 2, 0), new THREE.Quaternion(), new THREE.Vector3(b.w, b.h, depth * 0.85))
      ref.current.setMatrixAt(i, m)
      ref.current.setColorAt(i, col.set(b.c))
    })
    ref.current.instanceMatrix.needsUpdate = true
    if (ref.current.instanceColor) ref.current.instanceColor.needsUpdate = true
  }, [data, depth])

  return (
    <group position={p} rotation={rot}>
      <instancedMesh key={data.length} ref={ref} args={[null, null, data.length]} frustumCulled={false} castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial roughness={0.8} />
      </instancedMesh>
    </group>
  )
}

/* ---------- PROPS KECIL ---------- */
function Plant({ p, s = 1 }) {
  return (
    <group position={p} scale={s}>
      <Cyl p={[0, 0.1, 0]} r={0.1} rtop={0.13} h={0.2} c="#d9cdb8" rg={0.9} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = i * 0.8
        return <Sph key={i} p={[Math.cos(a) * 0.07, 0.32 + (i % 3) * 0.08, Math.sin(a) * 0.07]} r={0.1} sc={[1, 1.3, 1]} c={i % 2 ? '#3a7d44' : '#2f6b3a'} rg={0.9} />
      })}
    </group>
  )
}

function Laptop({ p, ry = 0 }) {
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <B p={[0, 0.008, 0]} s={[0.3, 0.016, 0.21]} c="#c9c9c9" m={0.9} rg={0.3} />
      <group position={[0, 0.016, -0.1]} rotation={[-0.35, 0, 0]}>
        <B p={[0, 0.1, 0]} s={[0.3, 0.2, 0.012]} c="#c9c9c9" m={0.9} rg={0.3} />
        <B p={[0, 0.1, 0.007]} s={[0.27, 0.17, 0.002]} c="#1b2a33" e="#3a6f8f" ei={0.6} />
      </group>
    </group>
  )
}

function Mug({ p }) {
  return (
    <group position={p}>
      <Cyl p={[0, 0.045, 0]} r={0.04} h={0.09} c="#f5f5f0" />
      <Tor p={[0.045, 0.05, 0]} R={0.025} t={0.008} c="#f5f5f0" />
    </group>
  )
}

/* ---------- 2 MEJA PANJANG (tengah) ---------- */
const TX = [-1.0, -0.16, 0.68, 1.52, 2.36, 3.2]

function LongTables() {
  const cx = 1.1, L = 5.2
  return (
    <group>
      {[-0.85, 0.35].map((z) => (
        <group key={z} position={[cx, 0, z]}>
          <B p={[0, 0.75, 0]} s={[L, 0.05, 1.0]} wood c="#b88a5a" rg={0.5} />
          {[-L / 2 + 0.4, L / 2 - 0.4].map((x) => (
            <group key={x}>
              <B p={[x, 0.37, 0]} s={[0.06, 0.74, 0.8]} {...METAL} />
              <B p={[x, 0.015, 0]} s={[0.12, 0.03, 0.9]} {...METAL} />
            </group>
          ))}
          <B p={[0, 0.5, 0]} s={[L - 0.8, 0.04, 0.06]} {...METAL} />
        </group>
      ))}
      {/* papan penghubung + panel stopkontak (ref. Koepa Kupie) */}
      <B p={[cx, 0.75, -0.25]} s={[L, 0.05, 0.2]} wood c="#b88a5a" rg={0.5} />
      <B p={[cx, 0.855, -0.25]} s={[L - 0.2, 0.16, 0.03]} c="#d8cdb8" rg={0.6} />
      {TX.map((x) => (
        <group key={x}>
          <B p={[x, 0.855, -0.265]} s={[0.07, 0.07, 0.006]} c="#222" />
          <B p={[x, 0.855, -0.235]} s={[0.07, 0.07, 0.006]} c="#222" />
        </group>
      ))}
      {TX.map((x) => (
        <group key={'c' + x}>
          <Chair p={[x, 0, -1.63]} ry={0} />
          <Chair p={[x, 0, 1.13]} ry={Math.PI} />
        </group>
      ))}
      <Laptop p={[TX[1], 0.775, -1.05]} ry={Math.PI} />
      <Laptop p={[TX[4], 0.775, 0.65]} ry={0} />
      <Mug p={[TX[3], 0.775, -1.05]} />
      <Mug p={[TX[2], 0.775, 0.65]} />
      <Mug p={[TX[5], 0.775, 0.65]} />
      {[-0.4, 1.1, 2.6].map((x) => <Pendant key={x} p={[x, 2.2, -0.25]} top={CEIL} />)}
    </group>
  )
}

/* ---------- RAK BUKU VERTIKAL (pembatas, buku di kedua sisi) ---------- */
function VerticalShelf() {
  const L = 3.5, H = 2.2
  const rows = [0.1, 0.55, 1.0, 1.45, 1.9]
  return (
    <group position={[-3.95, 0, -0.335]}>
      <B p={[0, H / 2, 0]} s={[0.03, H, L]} wood c="#6a4a2c" />
      <B p={[0, 0.05, 0]} s={[0.4, 0.1, L]} wood c="#5a3d24" />
      <B p={[0, H, 0]} s={[0.42, 0.04, L]} wood c="#5a3d24" />
      {[-L / 2, -L / 4, 0, L / 4, L / 2].map((z) => <B key={z} p={[0, H / 2, z]} s={[0.4, H, 0.04]} wood c="#5a3d24" />)}
      {rows.slice(1).map((y) => <B key={y} p={[0, y, 0]} s={[0.4, 0.025, L]} wood c="#6a4a2c" />)}
      {rows.map((y, i) => (
        <group key={y}>
          {[0.1, -0.1].map((dx, k) => (
            <Books key={k} p={[dx, y + (i ? 0.0125 : 0), 0]} rot={[0, Math.PI / 2, 0]} len={L - 0.15} depth={0.18} maxH={0.34} seed={i * 2 + k + 1} />
          ))}
        </group>
      ))}
      <Plant p={[0, H + 0.02, -1.0]} />
      <Plant p={[0, H + 0.02, 1.2]} s={0.8} />
    </group>
  )
}

/* ---------- RAK BUKU POHON + BANGKU (sudut kiri bawah) ---------- */
function Branch({ a, b, seed }) {
  const [p1, p2] = a[0] <= b[0] ? [a, b] : [b, a]
  const dx = p2[0] - p1[0], dy = p2[1] - p1[1]
  const len = Math.hypot(dx, dy), ang = Math.atan2(dy, dx), w = 0.07
  return (
    <group position={[(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2, 0.14]} rotation={[0, 0, ang]}>
      <B p={[0, 0, 0]} s={[len, w, 0.26]} wood c="#5a3a22" rg={0.6} />
      <B p={[0, -w / 2 - 0.006, 0]} s={[len, 0.012, 0.2]} c="#ffcf8a" e="#ffb55a" ei={2.5} />
      <Books p={[0, w / 2, 0.02]} len={len - 0.12} depth={0.22} seed={seed} maxH={0.26} />
    </group>
  )
}

const BRANCHES = [
  [[0, 1.0], [-1.3, 1.35]], [[0, 1.1], [1.3, 1.4]],
  [[0, 1.55], [-1.4, 2.05]], [[0, 1.7], [1.3, 2.15]],
  [[0, 2.05], [-0.9, 2.65]], [[0, 2.2], [0.95, 2.7]],
]
const LEAF_ENDS = [[-1.3, 1.35], [1.3, 1.4], [-1.4, 2.05], [1.3, 2.15], [-0.9, 2.65], [0.95, 2.7], [0, 2.8]]

function TreeShelf() {
  return (
    <group position={[-5.97, 0, 2.2]} rotation={[0, Math.PI / 2, 0]}>
      <B p={[0, 1.4, -0.02]} s={[3.5, 2.8, 0.03]} c="#3b2a1c" rg={0.9} />
      <Cyl p={[0, 0.65, 0.1]} r={0.2} rtop={0.11} h={1.3} wood c="#4a2f1b" />
      <Cyl p={[0, 2.05, 0.1]} r={0.11} rtop={0.06} h={1.5} wood c="#4a2f1b" />
      {BRANCHES.map(([a, b], i) => <Branch key={i} a={a} b={b} seed={i + 11} />)}
      {LEAF_ENDS.flatMap(([x, y], i) => [
        [x - 0.1, y + 0.12, 0.14, '#3f8a4f'], [x + 0.12, y + 0.22, 0.12, '#2f7a45'], [x, y + 0.32, 0.1, '#5aa05a'],
      ].map(([lx, ly, r, c], k) => <Sph key={i + '_' + k} p={[lx, ly, 0.03]} r={r} sc={[1, 1, 0.3]} c={c} rg={0.9} />))}
      <pointLight position={[0, 1.7, 0.8]} color="#ffbe7a" intensity={4} distance={4.5} />
    </group>
  )
}

function Banquette() {
  const fabric = '#a8683a'
  return (
    <group>
      {/* sepanjang dinding kiri */}
      <group position={[-5.5, 0, 2.2]}>
        <B p={[0, 0.2, 0]} s={[0.6, 0.4, 3.2]} c={fabric} rg={0.95} />
        <B p={[0, 0.43, 0]} s={[0.58, 0.07, 3.1]} c="#b4743f" rg={0.95} />
        <B p={[-0.24, 0.65, 0]} s={[0.14, 0.5, 3.2]} c={fabric} rg={0.95} />
        {[-1.1, -0.2, 0.7, 1.3].map((z, i) => (
          <Sph key={z} p={[-0.1, 0.65, z]} r={0.18} sc={[0.4, 1, 1]} rot={[0, 0, i ? 0.15 : -0.15]} c={i % 2 ? '#b9b3a8' : '#8f8a7c'} rg={0.95} />
        ))}
      </group>
      {/* sepanjang kaca depan */}
      <group position={[-3.9, 0, 3.62]}>
        <B p={[0, 0.2, 0]} s={[2.6, 0.4, 0.6]} c={fabric} rg={0.95} />
        <B p={[0, 0.43, 0]} s={[2.5, 0.07, 0.58]} c="#b4743f" rg={0.95} />
        <B p={[0, 0.65, 0.24]} s={[2.6, 0.5, 0.14]} c={fabric} rg={0.95} />
        {[-0.8, 0.3, 0.9].map((x, i) => (
          <Sph key={x} p={[x, 0.65, 0.12]} r={0.18} sc={[1, 1, 0.4]} c={i % 2 ? '#b9b3a8' : '#8f8a7c'} rg={0.95} />
        ))}
      </group>
    </group>
  )
}

function CoffeeTable({ p, pouf }) {
  return (
    <group position={p}>
      <Cyl p={[0, 0.46, 0]} r={0.32} h={0.04} wood c="#b88a5a" rg={0.5} />
      <Cyl p={[0, 0.23, 0]} r={0.03} h={0.44} {...METAL} />
      <Cyl p={[0, 0.01, 0]} r={0.18} h={0.02} {...METAL} />
      <Cyl p={pouf} r={0.2} h={0.4} c="#d9c7a3" rg={0.95} />
      <Cyl p={[pouf[0], pouf[1] + 0.21, pouf[2]]} r={0.19} h={0.04} c="#e4d4b2" rg={0.95} />
    </group>
  )
}

function TreeSeating() {
  return (
    <group>
      <TreeShelf />
      <Banquette />
      <CoffeeTable p={[-4.6, 0, 2.2]} pouf={[0.6, 0.2, 0]} />
      <CoffeeTable p={[-3.4, 0, 2.7]} pouf={[0.6, 0.2, 0]} />
      <Pendant p={[-4.6, 2.2, 2.2]} top={CEIL} />
      <Pendant p={[-3.4, 2.2, 2.7]} top={CEIL} />
    </group>
  )
}

/* ---------- TOILET LANTAI 2 (kecil, di sebelah tangga) ---------- */
function Toilet2() {
  const W = '#efe9de', xc = -4.0
  return (
    <group>
      <B p={[-3.95, 0.005, -3.285]} s={[0.9, 0.01, 1.43]} c="#d9d9d6" rg={0.3} />
      <B p={[-4.37, 1.6, -3.285]} s={[0.06, 3.2, 1.43]} c={W} />
      <B p={[-3.95, 1.6, -2.6]} s={[0.9, 3.2, 0.06]} c={W} />
      <B p={[-3.5, 1.6, -3.635]} s={[0.06, 3.2, 0.67]} c={W} />
      <B p={[-3.5, 2.675, -2.95]} s={[0.06, 1.15, 0.7]} c={W} />
      <group position={[-3.5, 0, -3.3]} rotation={[0, 1.2, 0]}>
        <B p={[0, 1.025, 0.35]} s={[0.04, 2.05, 0.7]} wood c="#c9b79a" />
        <B p={[0, 1.0, 0.65]} s={[0.04, 0.03, 0.12]} {...METAL} />
      </group>
      <Text position={[-3.95, 1.8, -2.565]} fontSize={0.07} color="#333" anchorX="center" anchorY="middle">TOILET</Text>
      <B p={[xc, 0.7, -3.92]} s={[0.38, 0.4, 0.16]} c="#ffffff" rg={0.2} />
      <Cyl p={[xc, 0.18, -3.75]} r={0.1} rtop={0.12} h={0.36} c="#ffffff" rg={0.2} />
      <Sph p={[xc, 0.4, -3.72]} r={0.19} sc={[1, 0.55, 1.4]} c="#ffffff" rg={0.2} />
      <Tor p={[xc, 0.46, -3.72]} R={0.16} t={0.02} sc={[1, 1.3, 1]} rot={[Math.PI / 2, 0, 0]} c="#f0f0f0" />
      <Sph p={[-4.2, 0.86, -3.0]} r={0.18} sc={[0.8, 0.4, 1.1]} c="#ffffff" rg={0.2} />
      <Cyl p={[-4.32, 0.99, -3.0]} r={0.012} h={0.14} {...METAL} />
      <B p={[-4.34, 1.5, -3.0]} s={[0.02, 0.6, 0.4]} c="#cfd9de" m={1} rg={0.05} />
    </group>
  )
}

/* ---------- MEJA BULAT (posisi diperkirakan dari denah) ---------- */
const DARK = [[-2.0, -2.95], [0.8, -2.95], [3.6, -2.95], [-2.8, 0.9], [-0.6, 2.9], [2.1, 3.1]]
const LIGHT = [[-0.6, -2.95], [2.2, -2.95], [-2.9, -1.2], [1.0, 1.95], [3.0, 2.0], [3.5, 3.1]]

function RoundSeating() {
  return (
    <group>
      {DARK.map(([x, z]) => <RoundTable key={'d' + x + z} p={[x, 0, z]} />)}
      {LIGHT.map(([x, z], i) => <RoundTable key={'l' + x + z} p={[x, 0, z]} r={0.32} seats={2} a0={i === 3 || i === 4 ? Math.PI / 2 : 0} />)}
      {[...DARK, ...LIGHT].map(([x, z]) => <Pendant key={'p' + x + z} p={[x, 2.3, z]} top={CEIL} />)}
    </group>
  )
}

/* ---------- QUIET ROOM (sisi kanan penuh) ---------- */
const QZ = [-3.0, -2.1, -1.2, 1.2, 2.1, 3.0]
const DIV = [-3.45, -2.55, -1.65, -0.75, 0.75, 1.65, 2.55, 3.45]
const SLAT = [...Array.from({ length: 24 }, (_, i) => -3.9 + i * 0.14), ...Array.from({ length: 24 }, (_, i) => 0.6 + i * 0.14)]

function QuietRoom() {
  return (
    <group>
      <B p={[5.38, 0.005, 0]} s={[1.24, 0.01, 8]} c="#4a4f48" rg={1} />
      {/* dinding akustik kayu + pintu */}
      <B p={[4.7, 1.625, -2.25]} s={[0.12, 3.25, 3.5]} wood c="#6a4528" />
      <B p={[4.7, 1.625, 2.25]} s={[0.12, 3.25, 3.5]} wood c="#6a4528" />
      <B p={[4.7, 2.675, 0]} s={[0.12, 1.15, 1.0]} wood c="#6a4528" />
      {SLAT.map((z) => <B key={z} p={[4.625, 1.6, z]} s={[0.03, 3.1, 0.06]} wood c="#8a5e38" />)}
      <group position={[4.7, 0, -0.48]} rotation={[0, -1.1, 0]}>
        <B p={[0, 1.05, 0.475]} s={[0.04, 2.1, 0.95]} wood c="#7a5230" />
        <B p={[-0.04, 1.0, 0.85]} s={[0.03, 0.03, 0.12]} {...METAL} />
      </group>
      <Text position={[4.6, 2.55, 0]} rotation={[0, -Math.PI / 2, 0]} fontSize={0.11} color="#f5ede0" anchorX="center" anchorY="middle">QUIET ROOM</Text>
      <Text position={[4.6, 2.38, 0]} rotation={[0, -Math.PI / 2, 0]} fontSize={0.045} color="#d9cdb8" anchorX="center" anchorY="middle">silence · coffee · focus</Text>
      {/* meja individual dengan sekat privasi */}
      {QZ.map((z, i) => (
        <group key={z}>
          <B p={[5.8, 0.74, z]} s={[0.38, 0.04, 0.8]} wood c="#b88a5a" rg={0.5} />
          <B p={[5.8, 0.36, z - 0.38]} s={[0.36, 0.72, 0.03]} c="#d8cdb8" />
          <B p={[5.8, 0.36, z + 0.38]} s={[0.36, 0.72, 0.03]} c="#d8cdb8" />
          <Chair p={[5.4, 0, z]} ry={Math.PI / 2} />
          <group position={[5.9, 0.76, z + 0.27]}>
            <Cyl p={[0, 0.01, 0]} r={0.05} h={0.02} c="#222" />
            <Cyl p={[0, 0.17, 0]} r={0.008} h={0.3} c="#222" />
            <Cyl p={[-0.04, 0.33, 0]} r={0.065} rtop={0.02} h={0.07} rot={[0, 0, 0.5]} c="#1d1d1f" e="#ffd9a0" ei={1.5} />
            <Sph p={[-0.06, 0.3, 0]} r={0.03} c="#fff3d6" e="#ffcf8a" ei={3} />
          </group>
        </group>
      ))}
      {DIV.map((z) => <B key={z} p={[5.8, 0.98, z]} s={[0.36, 0.5, 0.025]} wood c="#5a3d24" />)}
      <Laptop p={[5.78, 0.76, QZ[1]]} ry={-Math.PI / 2} />
      <Laptop p={[5.78, 0.76, QZ[4]]} ry={-Math.PI / 2} />
      <Mug p={[5.8, 0.76, QZ[0] + 0.15]} />
      {/* rak buku dinding di atas meja (ref. Unsocial Ape) */}
      {[[-2.1, 1], [2.1, 3]].map(([zc, seed]) => (
        <group key={zc}>
          {[1.5, 2.0].map((y, k) => (
            <group key={y}>
              <B p={[5.87, y, zc]} s={[0.22, 0.03, 2.75]} wood c="#6a4a2c" />
              <Books p={[5.87, y + 0.015, zc]} rot={[0, Math.PI / 2, 0]} len={2.7} depth={0.2} maxH={0.3} seed={seed + k * 4} />
            </group>
          ))}
        </group>
      ))}
      {/* pencahayaan hangat */}
      <B p={[5.38, 3.15, 0]} s={[0.06, 0.04, 7]} c="#fff3d6" e="#ffcf8a" ei={2} />
      <pointLight position={[5.3, 2.6, -2.1]} color="#ffcf8a" intensity={5} distance={4} />
      <pointLight position={[5.3, 2.6, 2.1]} color="#ffcf8a" intensity={5} distance={4} />
    </group>
  )
}

export default function Floor2Interior() {
  return (
    <group position={[0, DIM.FLOOR_H + 0.05, 0]}>
      <LongTables />
      <VerticalShelf />
      <TreeSeating />
      <Toilet2 />
      <RoundSeating />
      <QuietRoom />
      <Plant p={[-5.7, 0, -0.5]} s={1.2} />
      <Plant p={[4.45, 0, -0.85]} s={1.1} />
      <Plant p={[4.45, 0, 0.85]} s={1.1} />
    </group>
  )
}