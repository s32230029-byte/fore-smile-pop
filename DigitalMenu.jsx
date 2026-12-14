import { useLayoutEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { CanvasTexture, SRGBColorSpace } from 'three'
import { B } from './parts'
// Selected items and listed prices from https://fore.coffee/menu/
const MENUS = [
  {
    x: -0.9,
    title: 'Fore Signature',
    accent: '#e5bb71',
    pages: [
      [['Iced Butterscotch Sea Salt Latte', '33.000', '#ae672d', '#f6deb3'], ['Iced Aren Latte', '29.000', '#764026', '#e0a96b'], ['Iced Pandan Latte', '29.000', '#78854d', '#d7bd7f']],
      [['Iced Buttercream Latte', '33.000', '#a65c32', '#f2d6ab'], ['Iced Kopi Dari Tani', '25.000', '#542c20', '#c28d55'], ['Hot Pandan Latte', '29.000', '#577445', '#e5d5a7']],
    ],
  },
  {
    x: 0.475,
    title: 'Non Coffee',
    accent: '#bfe497',
    pages: [
      [['Iced Matcha Butter Salt Cream', '31.000', '#4b7b3f', '#f6e5bd'], ['Iced Dark Chocolate', '34.000', '#422621', '#98654d'], ['Iced Matcha Green Tea', '34.000', '#568345', '#c8dba0']],
      [['Iced Almond Choco', '39.000', '#66412e', '#c79a72'], ['Hot Matcha Green Tea', '34.000', '#668a45', '#e5edbd'], ['Hot Dark Chocolate', '34.000', '#502c22', '#b17755']],
    ],
  },
  {
    x: 1.85,
    title: 'Fore Deli',
    accent: '#facaa0',
    pages: [
      [['Almond Croissant', '36.000'], ['Butter Croissant', '24.000'], ['Triple Cheese Danish', '36.000']],
      [['Beef & Omelette Toast', '36.000'], ['Mushroom Truffle Sandwich', '42.000'], ['Choco Melt Muffin', '36.000']],
    ],
  },
]
const PAGE_SECONDS = 7
const TRANSITION_SECONDS = 0.65
const SCREEN_Y = 1.75
const SCREEN_Z = -3.97
const SCREEN_FRAME = [1.1, 0.62, 0.04]
const SCREEN_FACE = [1.04, 0.56]
const SCREEN_FACE_Z = 0.026
function drawDrink(ctx, x, y, body, top, hot) {
  ctx.save()
  ctx.translate(x, y)
  ctx.fillStyle = '#0c3429'
  ctx.beginPath()
  ctx.ellipse(0, 65, 61, 10, 0, 0, Math.PI * 2)
  ctx.fill()
  const drink = ctx.createLinearGradient(0, -55, 0, 64)
  drink.addColorStop(0, top)
  drink.addColorStop(0.38, top)
  drink.addColorStop(0.75, body)
  drink.addColorStop(1, body)
  ctx.beginPath()
  ctx.moveTo(-48, -50)
  ctx.lineTo(48, -50)
  ctx.lineTo(36, 55)
  ctx.quadraticCurveTo(0, 68, -36, 55)
  ctx.closePath()
  ctx.fillStyle = drink
  ctx.fill()
  ctx.strokeStyle = '#fff8e999'
  ctx.lineWidth = 3
  ctx.stroke()
  ctx.fillStyle = hot ? '#faf1db' : top
  ctx.beginPath()
  ctx.ellipse(0, -50, 49, 12, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  if (!hot) {
    ctx.fillStyle = '#fff8e966'
    ctx.fillRect(-34, -33, 27, 13)
    ctx.fillRect(8, -39, 26, 13)
  }
  ctx.fillStyle = '#faf1db'
  ctx.fillRect(-34, 3, 68, 28)
  ctx.fillStyle = '#103b2e'
  ctx.textAlign = 'center'
  ctx.font = 'bold 20px sans-serif'
  ctx.fillText('FORE', 0, 24)
  ctx.restore()
}
function drawDrinkCard(ctx, [name, price, body, top], index, accent) {
  const x = 32 + 260 * index
  ctx.fillStyle = '#245344'
  ctx.fillRect(x, 153, 248, 250)
  drawDrink(ctx, x + 124, 224, body, top, name.startsWith('Hot '))
  const words = name.split(' ')
  const split = Math.ceil(words.length / 2)
  ctx.textAlign = 'center'
  ctx.fillStyle = '#fff8e9'
  ctx.font = 'bold 25px sans-serif'
  ctx.fillText(words.slice(0, split).join(' '), x + 124, 322, 224)
  ctx.fillText(words.slice(split).join(' '), x + 124, 350, 224)
  ctx.fillStyle = accent
  ctx.font = 'bold 24px sans-serif'
  ctx.fillText('Rp ' + price, x + 124, 385)
  ctx.textAlign = 'left'
}
function drawPage(ctx, menu, page, left) {
  ctx.save()
  ctx.translate(left, 0)
  const isDeli = menu.x === MENUS[1].x && page >= MENUS[1].pages.length
  const title = isDeli ? MENUS[2].title : menu.title
  const accent = isDeli ? MENUS[2].accent : menu.accent
  ctx.fillStyle = '#103b2e'
  ctx.fillRect(0, 0, 832, 448)
  ctx.fillStyle = accent
  ctx.fillRect(0, 0, 832, 9)
  ctx.font = 'bold 24px sans-serif'
  ctx.fillText('FORE COFFEE', 42, 60)
  ctx.fillStyle = '#fff8e9'
  ctx.font = 'bold 62px Georgia, serif'
  ctx.fillText(title, 40, 130)
  menu.pages[page].forEach((item, index) => {
    const [name, price, body] = item
    if (body) {
      drawDrinkCard(ctx, item, index, accent)
      return
    }
    const y = 225 + index * 76
    ctx.fillStyle = index === 0 ? '#245344' : '#184638'
    ctx.fillRect(32, y - 44, 768, 61)
    ctx.fillStyle = '#fff8e9'
    ctx.font = 'bold 34px sans-serif'
    ctx.fillText(name, 49, y, 542)
    ctx.fillStyle = accent
    ctx.font = 'bold 30px sans-serif'
    ctx.textAlign = 'right'
    ctx.fillText('Rp ' + price, 779, y)
    ctx.textAlign = 'left'
  })
  ctx.restore()
}
function MenuScreen({ menu, delay }) {
  const material = useRef(null)
  const invalidate = useThree(s=>s.invalidate)
  const display = useRef(null)
  useLayoutEffect(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 832
    canvas.height = 448
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const texture = new CanvasTexture(canvas)
    texture.colorSpace = SRGBColorSpace
    const screenMaterial = material.current
    drawPage(ctx, menu, 0, 0)
    screenMaterial.map = texture
    screenMaterial.needsUpdate = true
    invalidate()
    display.current = { ctx, texture, elapsed: -delay, lastDraw: 0, page: 0 }
    return () => {
      display.current = null
      screenMaterial.map = null
      texture.dispose()
    }
  }, [menu, delay])
  useFrame((_, delta) => {
    const screen = display.current
    if (!screen) return
    screen.elapsed += delta
    const elapsed = Math.max(0, screen.elapsed)
    const page = Math.floor(elapsed / PAGE_SECONDS) % menu.pages.length
    const timeOnPage = elapsed % PAGE_SECONDS
    const transition = Math.max(0, (timeOnPage - PAGE_SECONDS + TRANSITION_SECONDS) / TRANSITION_SECONDS)
    const drawInterval = transition > 0 ? 1 / 30 : 0.2
    if (page === screen.page && elapsed - screen.lastDraw < drawInterval) return
    const offset = Math.round(832 * transition * transition * (3 - 2 * transition))
    drawPage(screen.ctx, menu, page, -offset)
    if (offset > 0) drawPage(screen.ctx, menu, (page + 1) % menu.pages.length, 832 - offset)
    screen.ctx.fillStyle = menu.accent
    screen.ctx.fillRect(32, 420, 768 * timeOnPage / PAGE_SECONDS, 4)
    screen.texture.needsUpdate = true
    screen.lastDraw = elapsed
    screen.page = page
  })
  return (
    <group position={[menu.x, SCREEN_Y, SCREEN_Z]}>
      <B s={SCREEN_FRAME} c="#111111" />
      <mesh position={[0, 0, SCREEN_FACE_Z]}>
        <planeGeometry args={SCREEN_FACE} />
        <meshBasicMaterial ref={material} toneMapped={false} />
      </mesh>
    </group>
  )
}
export default function DigitalMenu() {
  return MENUS.map((menu, idx) => <MenuScreen key={menu.title} menu={menu} delay={idx*1.2}/>)
}
