import { Text } from './Print'
import { B, Cyl, Sph, Tor, GlassMat, GlassBox, Chair, RoundTable, Pendant, Pastry, pegTex } from './parts'
import DigitalMenu from './DigitalMenu'
import { REGULAR_MERCH_SHIFT } from './sceneConfig'


const METAL = { c: '#2b2b2b', m: 0.8, rg: 0.4 }


function Cashier() {
  // Slat disesuaikan dengan lebar counter depan
  const slats = Array.from(
    { length: 39 },
    (_, i) => -1.32 + i * 0.094
  )

  return (
    <group position={[2.875, 0, 0]}>

      {/* COUNTER DEPAN */}
      <B p={[0.475, 0.05, -3.15]} s={[3.8, 0.1, 0.5]} c="#111111" />
      <B p={[0.475, 0.52, -3.1]} s={[3.8, 0.8, 0.6]} c="#154b37" rg={0.35} m={0.2} />

      {/* PANEL KAYU DEPAN */}
      {slats.map((x) => (
        <B
          key={x}
          p={[x, 0.52, -2.78]}
          s={[0.07, 0.78, 0.03]}
          wood
          c="#b88659"
        />
      ))}

      <B p={[0.475, 0.07, -2.87]} s={[3.8, 0.04, 0.02]} c="#ffb04a" e="#ffa43a" ei={3} />
      <B p={[0.475, 0.95, -3.1]} s={[3.95, 0.06, 0.72]} c="#d1b898" wood rg={0.45} />

      {/* POS */}
      {[-1.2, 0.56].map((x) => (
        <group key={x} position={[x, 0.98, -3.05]}>
          <Cyl p={[0, 0.05, 0]} r={0.03} h={0.1} {...METAL} />
          <B p={[0, 0.15, 0]} s={[0.3, 0.2, 0.02]} c="#101214" rot={[-0.4, 0, 0]} e="#1f5f55" ei={0.6} />
        </group>
      ))}

      {[0.82, 0.91, 1.0].map((x) => (
        <Cyl key={x} p={[x, 1.03, -2.95]} r={0.04} h={0.1} c="#f5f5f0" />
      ))}

      {/* ETALASE PASTRY DEPAN */}
      <B p={[1.55, 1.0, -3.1]} s={[1.3, 0.04, 0.5]} wood c="#8a6038" />
      <GlassBox p={[1.55, 1.2, -3.1]} s={[1.3, 0.36, 0.5]} />

      {[0, 1, 2, 3, 4].map((i) => (
        <Pastry
          key={i}
          kind={i % 2 ? 'croissant' : 'donut'}
          i={i}
          p={[1.1 + i * 0.22, 1.02, -3.1]}
        />
      ))}

      {/* BACK BAR - SEJAJAR DENGAN COUNTER */}
      <B
        p={[0.475, 0.45, -3.8]}
        s={[3.4, 0.9, 0.4]}
        c="#2b2d31"
        rg={0.5}
      />

      <B
        p={[0.475, 0.92, -3.8]}
        s={[3.5, 0.04, 0.45]}
        c="#d8d4cc"
        rg={0.3}
      />

      {/* MESIN KOPI */}
      <group position={[-0.375, 0.94, -3.8]}>
        <B p={[0, 0.24, 0]} s={[0.8, 0.46, 0.4]} c="#c9c9c9" m={0.9} rg={0.25} />
        <B p={[0, 0.5, 0]} s={[0.82, 0.04, 0.42]} c="#222" />

        {[-0.2, 0.2].map((x) => (
          <group key={x}>
            <Cyl p={[x, 0.2, 0.24]} r={0.04} h={0.06} {...METAL} />
            <B p={[x, 0.2, 0.32]} s={[0.025, 0.025, 0.12]} c="#222" />
          </group>
        ))}

        <B p={[0, 0.06, 0.22]} s={[0.65, 0.02, 0.1]} c="#555" m={0.8} />
      </group>

      {/* COFFEE GRINDER */}
      <group position={[1.125, 0.94, -3.8]}>
        <Cyl p={[0, 0.11, 0]} r={0.08} h={0.22} c="#222" />
        <Cyl p={[0, 0.3, 0]} r={0.09} rtop={0.14} h={0.2} c="#6b4a30" o={0.8} />
      </group>

      {/* RAK CUP */}
      <B
        p={[0.475, 1.15, -3.9]}
        s={[2.8, 0.04, 0.18]}
        wood
        c="#a9784a"
      />

      {/* CUP */}
      {[-0.775, -0.375, 0.025, 1.025, 1.425, 1.775].map((x) => (
        <Cyl
          key={x}
          p={[x, 1.21, -3.9]}
          r={0.035}
          rtop={0.045}
          h={0.09}
          c="#f5f5f0"
        />
      ))}

      <DigitalMenu />

      {/* TIPOGRAFI DINDING */}
      <Text position={[0.475, 2.85, -3.98]} fontSize={0.4} color="#2b2b2b" anchorX="center" anchorY="middle">
        Latte
      </Text>

      <Text
        position={[0.475, 2.62, -3.98]}
        fontSize={0.09}
        maxWidth={3.2}
        textAlign="center"
        color="#3a3a3a"
        anchorX="center"
        anchorY="top"
      >
        {'n. / A warm hug in a ceramic cup. Best served slow, paired with good music and zero deadlines.'}
      </Text>

      {[-1.5, 0, 1.5].map((x) => (
        <Pendant key={x} p={[x, 2.45, -2.95]} />
      ))}

    </group>
  )
}


/* ---------- ETALASE PASTRY ---------- */
const TAG = {
  donut: 'Donut\nRp 18K',
  croissant: 'Croissant\nRp 25K',
  muffin: 'Muffin\nRp 22K',
  bread: 'Roti\nRp 20K'
}

function PastryCabinet() {
  const shelves = [0.95, 1.3, 1.65]
  const kinds = ['donut', 'croissant', 'muffin', 'donut', 'bread', 'donut']

  return (
    <group position={[5.55, 0, -1.15]}>
      <B p={[0, 0.4, 0]} s={[0.85, 0.8, 2.7]} wood c="#8a6038" />
      <B p={[0.4, 1.375, 0]} s={[0.03, 1.15, 2.7]} c="#e9e1d2" />
      <B p={[0, 1.97, 0]} s={[0.85, 0.05, 2.7]} c="#2b2b2b" rg={0.4} />

      <mesh position={[-0.425, 1.375, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[2.7, 1.15]} />
        <GlassMat op={0.14} />
      </mesh>

      {[-1.35, 1.35].map((z) => (
        <mesh key={z} position={[0, 1.375, z]}>
          <planeGeometry args={[0.85, 1.15]} />
          <GlassMat op={0.14} />
        </mesh>
      ))}

      {[[-0.425, -1.35], [-0.425, 1.35]].map(([x, z]) => (
        <B key={z} p={[x, 1.375, z]} s={[0.03, 1.15, 0.03]} {...METAL} />
      ))}

      {shelves.map((y, si) => (
        <group key={y}>
          <B p={[0, y, 0]} s={[0.8, 0.02, 2.6]} c="#cfe3e8" o={0.55} rg={0.1} />
          <B p={[-0.01, y + 0.33, 0]} s={[0.04, 0.01, 2.5]} c="#ffd9a0" e="#ffc980" ei={2} />

          {Array.from({ length: 6 }, (_, j) => {
            const z = -1.0 + j * 0.4
            const k = kinds[(j + si) % 6]

            return (
              <group key={j}>
                <Pastry kind={k} i={j + si} p={[-0.05, y + 0.01, z]} />
                <Pastry kind={kinds[(j + si + 2) % 6]} i={j + si + 1} p={[0.17, y + 0.01, z + 0.1]} />

                {j % 2 === 0 && (
                  <group>
                    <B p={[-0.37, y + 0.05, z]} s={[0.012, 0.075, 0.17]} c="#ffffff" />
                    <Text position={[-0.377, y + 0.05, z]} rotation={[0, -Math.PI / 2, 0]} fontSize={0.026} lineHeight={1.1} color="#222" anchorX="center" anchorY="middle" textAlign="center">
                      {TAG[k]}
                    </Text>
                  </group>
                )}
              </group>
            )
          })}
        </group>
      ))}
    </group>
  )
}

/* ---------- MERCHANDISE ---------- */
function Merch() {
  return (
    <group position={[-2.1 + REGULAR_MERCH_SHIFT, 0, 0]}>
      <B p={[0, 1.6, -3.985]} s={[1.2, 1.2, 0.03]} map={pegTex()} rg={0.6} />

          <Text position={[0, 2.28, -3.94]} fontSize={0.075} color="#176b3a" anchorX="center" anchorY="middle">
            FORE MERCHANDISE
          </Text>
          {[-0.32, 0, 0.32].map((x, i) => (
            <group key={x} position={[x, 1.65, -3.93]}>
              <Tor p={[0, 0.2, 0]} R={0.07} t={0.012} sc={[1, 1.35, 1]} c="#ad9f82" />
              <B s={[0.24, 0.32, 0.05]} c={i === 1 ? '#176b3a' : '#e8d8b6'} />
              <Text position={[0, 0, 0.029]} fontSize={0.048} color={i === 1 ? '#ffffff' : '#176b3a'} anchorX="center" anchorY="middle">
                FORE
              </Text>
            </group>
          ))}


      {/* LEMARI BAWAH */}
      <B p={[0, 0.25, -3.7]} s={[1.2, 0.5, 0.6]} c="#f3f3f1" rg={0.5} />
      <B p={[0, 0.52, -3.7]} s={[1.22, 0.04, 0.62]} c="#ffffff" rg={0.4} />
      <B p={[0, 0.25, -3.395]} s={[0.012, 0.46, 0.01]} c="#bdbdb8" />

      {[-0.3, 0.3].map((x) => (
        <B key={x} p={[x, 0.36, -3.39]} s={[0.025, 0.12, 0.02]} {...METAL} />
      ))}

      <B p={[0, 0.69, -3.825]} s={[1.2, 0.3, 0.35]} c="#f3f3f1" rg={0.5} />
      <B p={[0, 0.85, -3.825]} s={[1.22, 0.03, 0.37]} c="#ffffff" rg={0.4} />

      {[-0.43, -0.22, 0, 0.22, 0.43].map((x, i) => (
        <group key={x} position={[x, 0.86, -3.82]}>
          <B p={[0, 0.08, 0]} s={[0.14, 0.16, 0.09]} c={i%2 ? '#52724b' : '#d1a25d'} />
          <B p={[0, 0.17, 0.005]} s={[0.15, 0.025, 0.1]} c={'#8e6645'} />
          {<B p={[0, 0.082, 0.047]} s={[0.09, 0.065, 0.004]} c="#faf0dc" />}
        </group>
      ))}

      {/* MUG DAN TUMBLER */}
      {[-0.42, -0.14, 0.14, 0.42].map((x, i) => (
        <group key={x} position={[x, 0.53, -3.55]}>
          <Cyl p={[0, 0.08, 0]} r={0.045} rtop={0.04} h={0.16} c={i % 2 ? '#176b3a' : '#f5e6c8'} />
<Cyl p={[0, 0.166, 0]} r={0.043} h={0.016} c="#292b27" />
        </group>
      ))}
    </group>
  )
}

/* ---------- TOILET + WASTAFEL ---------- */
function Toilet() {
  const W = '#efe9de'

  return (
    <group position={[-3.43, 0, 0]}>
      <B p={[0, 0.005, -3.215]} s={[1.42, 0.02, 1.57]} c="#d9d9d6" rg={0.3} />
      <B p={[-0.71, 1.7, -3.215]} s={[0.08, 3.4, 1.57]} c={W} />
      <B p={[0.71, 1.7, -3.215]} s={[0.08, 3.4, 1.57]} c={W} />
      <B p={[-0.48, 1.7, -2.47]} s={[0.46, 3.4, 0.08]} c={W} />
      <B p={[0.63, 1.7, -2.47]} s={[0.16, 3.4, 0.08]} c={W} />
      <B p={[0.15, 2.75, -2.47]} s={[0.8, 1.3, 0.08]} c={W} />

      <group position={[0.55, 0, -2.47]} rotation={[0, 1.3, 0]}>
        <B p={[-0.4, 1.05, 0]} s={[0.8, 2.1, 0.04]} wood c="#c9b79a" />
        <B p={[-0.72, 1.0, 0.04]} s={[0.03, 0.14, 0.03]} {...METAL} />
      </group>

      <Text position={[-0.48, 1.7, -2.42]} fontSize={0.07} color="#333" anchorX="center" anchorY="middle">
        TOILET
      </Text>

      {/* KLOSET */}
      <B p={[0.25, 0.7, -3.9]} s={[0.38, 0.4, 0.16]} c="#ffffff" rg={0.2} />
      <Cyl p={[0.25, 0.18, -3.75]} r={0.1} rtop={0.12} h={0.36} c="#ffffff" rg={0.2} />
      <Sph p={[0.25, 0.4, -3.72]} r={0.19} sc={[1, 0.55, 1.4]} c="#ffffff" rg={0.2} />
      <Tor p={[0.25, 0.46, -3.72]} R={0.16} t={0.02} sc={[1, 1.3, 1]} rot={[Math.PI / 2, 0, 0]} c="#f0f0f0" />

      {/* WASTAFEL */}
      <Sph p={[-0.5, 0.86, -3.2]} r={0.2} sc={[0.85, 0.4, 1.15]} c="#ffffff" rg={0.2} />
      <Cyl p={[-0.62, 0.99, -3.2]} r={0.012} h={0.14} {...METAL} />
      <Cyl p={[-0.57, 1.06, -3.2]} r={0.01} h={0.1} rot={[0, 0, Math.PI / 2]} {...METAL} />
      <B p={[-0.69, 1.5, -3.2]} s={[0.02, 0.6, 0.45]} c="#cfd9de" m={1} rg={0.05} />
    </group>
  )
}

/* ---------- AREA DUDUK ---------- */
const DARK = [
  [-4.7, 0.75],
  [-0.6, 0.44],
  [-4.9, 2.8],
  [-2.2, 2.85],
  [0.55, 2.85]
]

const LIGHT = [
  [-2.8, 0.2],
  [0.95, 0.2],
  [-3.5, 2.1],
  [-0.8, 2.4]
]

function Seating() {
  return (
    <group>
      {DARK.map(([x, z]) => (
        <RoundTable key={x + '_' + z} p={[x, 0, z]} />
      ))}

      {LIGHT.map(([x, z]) => (
        <RoundTable key={x + '_' + z} p={[x, 0, z]} r={0.32} seats={2} />
      ))}

      {[...DARK, ...LIGHT].map(([x, z]) => (
        <Pendant key={'p' + x + z} p={[x, 2.3, z]} />
      ))}
    </group>
  )
}

function Entrance() {
  return (
    <group>
      <B p={[3.45, 0.012, 3.45]} s={[1.5, 0.02, 0.7]} c="#2b2b2b" rg={0.95} />

      <Text position={[3.45, 0.03, 3.45]} rotation={[-Math.PI / 2, 0, 0]} fontSize={0.12} color="#d8d8d8" anchorX="center" anchorY="middle">
        WELCOME
      </Text>

    </group>
  )
}

export default function Floor1Interior() {
  return (
    <group position={[0, 0.05, 0]}>
      <Cashier />
      <PastryCabinet />
      <Merch />
      <Toilet />
      <Seating />
      <Entrance />
    </group>
  )
}
