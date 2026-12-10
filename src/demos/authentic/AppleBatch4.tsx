import { useEffect, useId, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  Flag,
  GalleryHorizontalEnd,
  Grid2X2,
  ListFilter,
  Mail,
  MapPin,
  Minus,
  Monitor,
  Navigation,
  Pause,
  Play,
  Plus,
  SlidersHorizontal,
  StickyNote,
  TextCursorInput,
} from 'lucide-react'
import { portoDiningCover, portoFacadeCover, portoRiverCover } from '../../data/studioImages'

const appleCSS = `
.apple4{color-scheme:light;--paper:light-dark(#fff,#1c1c1e);--group:light-dark(#f2f2f7,#2c2c2e);--ink:light-dark(#1d1d1f,#f5f5f7);--sub:light-dark(#606066,#b5b5bd);--line:light-dark(#d9d9df,#454548);--blue:light-dark(#0067cd,#70b4ff);width:100%;min-width:0;container-type:inline-size;border-radius:18px;background:var(--paper);color:var(--ink);box-shadow:0 0 0 1px light-dark(#1414251c,#ffffff26),0 3px 12px #0000000a;text-align:left;font:400 15px/1.35 -apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;letter-spacing:-.018em}
.dark .apple4,[data-theme=dark] .apple4{color-scheme:dark}
.apple4 *{box-sizing:border-box}
.apple4 :where(h2,h3,p,figure,ol,ul){margin:0}
.apple4 :where(button,input,textarea,select){font:inherit;color:inherit;max-width:100%;min-width:0}
.apple4 button{cursor:pointer;background:transparent;border:0;padding:0}
.apple4 :where(button,select,input,textarea,[tabindex]):focus-visible{outline:3px solid var(--blue);outline-offset:2px}
.apple4 button:disabled{opacity:.35;cursor:default}
.apple4 .pad4{padding:clamp(14px,4.3cqi,24px)}
.apple4 .stack4{display:grid;gap:14px}
.apple4 .row4,.apple4 .bar4{display:flex;align-items:center;gap:8px}
.apple4 .bar4{justify-content:space-between}
.apple4 h2{font-size:clamp(21px,6.3cqi,29px);font-weight:720;letter-spacing:-.045em;line-height:1.12}
.apple4 h3{font-size:16px;font-weight:650}
.apple4 small{color:var(--sub);font-size:12px}
.apple4 .act4{min-height:44px;color:var(--blue);font-weight:600}
.apple4 .icon4{width:44px;height:44px;display:inline-grid;place-items:center;flex:none;color:var(--blue)}
.apple4 .group4{background:var(--group);border-radius:12px;padding:0 12px}
.apple4 .line4{min-height:46px}.apple4 .line4+.line4{border-top:1px solid var(--line)}
.apple4 select,.apple4 input[type=text]{border:1px solid var(--line);border-radius:7px;background:var(--paper);padding:5px 7px}
.apple4 input[type=range]{accent-color:var(--blue);min-height:38px}
.apple4 .segment4{display:flex;align-items:stretch;background:var(--group);padding:3px;border-radius:10px;gap:2px}
.apple4 .segment4 button{flex:1;min-height:38px;border-radius:7px;font-size:13px}
.apple4 .segment4 button[aria-pressed=true]{background:var(--paper);box-shadow:0 1px 4px #0003;font-weight:650}
.apple4 svg{flex-shrink:0}.apple4 output{font-variant-numeric:tabular-nums}
`

function Surface({ title, css, children }: { title: string; css?: string; children: ReactNode }) {
  return (
    <section className="apple4 w-full" aria-label={title} lang="en">
      <style href="apple136-system" precedence="study-family">
        {appleCSS}
      </style>
      {css && (
        <style href={'apple136-' + title.replaceAll(' ', '-')} precedence="study-family">
          {css}
        </style>
      )}
      {children}
    </section>
  )
}

const stops = [
  { name: 'Washington Square', x: 55, y: 112 },
  { name: 'Coit Tower', x: 184, y: 71 },
  { name: 'Pier 39', x: 120, y: 28 },
]

export function MapStops() {
  const blockPattern = useId()
  const [order, setOrder] = useState([0, 1])
  const points = order.map((i) => stops[i])
  const route = 'M' + points.map((p, i) => (i ? `H${p.x}V${p.y}` : `${p.x},${p.y}`)).join(' ')
  function move(index: number) {
    const updated = [...order]
    updated.splice(index - 1, 0, updated.splice(index, 1)[0])
    setOrder(updated)
  }
  return (
    <Surface
      title="Maps directions"
      css={`
        .apple4 .map4 {
          display: block;
          width: 100%;
          aspect-ratio: 320/150;
          max-height: 265px;
          border-radius: 18px 18px 0 0;
          background: light-dark(#eee9e2, #323336);
        }
        .apple4 .pin4 {
          color: var(--blue);
        }
        .apple4 .route4 {
          list-style: none;
          padding: 0;
        }
        .apple4 .route4 li {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .apple4 .route4 strong {
          flex: 1;
          font-size: 14px;
        }
        .apple4 .route4 .icon4 {
          width: 36px;
        }
      `}
    >
      <svg
        className="map4"
        viewBox="0 0 320 150"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={'Driving route from ' + points.map((p) => p.name).join(' to ')}
      >
        <defs>
          <pattern id={blockPattern} width="32" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M2 2h9v7H2z M13 2h16v7H13z M2 11h14v6H2z M18 11h11v6H18z"
              fill="light-dark(#e0dbd4,#3c3d40)"
            />
          </pattern>
        </defs>
        <rect width="320" height="150" fill={`url(#${blockPattern})`} />
        <path d="M0 0h320v150h-29L247 83 184 28 0 16Z" fill="light-dark(#a8d9ed,#244d62)" />
        {[28, 71, 112, 141].map((y) => (
          <path key={y} d={`M-100 ${y}H${y + 159}`} stroke="light-dark(#fffdfb,#595b5e)" strokeWidth="4" />
        ))}
        {[12, 55, 88, 120, 150, 184, 225, 263].map((x) => (
          <path
            key={x}
            d={`M${x} ${Math.max(18, x - 159)}V155`}
            stroke="light-dark(#fffdfb,#595b5e)"
            strokeWidth="4"
          />
        ))}
        <rect x="16" y="76" width="34" height="31" rx="4" fill="light-dark(#b7dba7,#455e40)" />
        <path d="M18 104l30-25" stroke="light-dark(#e6efcc,#6c775c)" strokeWidth="2" />
        <text x="207" y="22" fill="light-dark(#37718b,#ade3f5)" fontSize="9" fontStyle="italic">
          San Francisco Bay
        </text>
        <text x="13" y="137" fill="var(--sub)" fontSize="7" letterSpacing="1.8">
          NORTH BEACH
        </text>
        <text x="154" y="99" fill="var(--sub)" fontSize="6.5">
          Telegraph Hill
        </text>
        <text x="60" y="24" fill="var(--sub)" fontSize="6.5">
          Beach St
        </text>
        <path
          d={route}
          fill="none"
          stroke="light-dark(#006add,#0961c2)"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path d={route} fill="none" stroke="#4da6ff" strokeWidth="3.5" strokeLinejoin="round" />
        {points.map((p, i) => (
          <g key={p.name}>
            <circle
              cx={p.x}
              cy={p.y}
              r="9"
              fill={i === 0 ? '#007aff' : '#d73832'}
              stroke="white"
              strokeWidth="2"
            />
            <text x={p.x} y={p.y + 3.4} textAnchor="middle" fill="white" fontSize="10" fontWeight="700">
              {i + 1}
            </text>
          </g>
        ))}
      </svg>
      <div className="pad4 stack4">
        <h2>Directions</h2>
        <ol className="group4 route4">
          {points.map((p, i) => (
            <li className="line4" key={p.name}>
              {i === 0 ? <Navigation className="pin4" size={17} /> : <MapPin size={17} />}
              <strong>{p.name}</strong>
              {i > 0 && (
                <button className="icon4" aria-label={'Move ' + p.name + ' earlier'} onClick={() => move(i)}>
                  <ArrowUp size={17} />
                </button>
              )}
              {order.length > 2 && (
                <button
                  className="icon4"
                  aria-label={'Remove ' + p.name}
                  onClick={() => setOrder(order.filter((id) => stops[id] !== p))}
                >
                  <Minus size={16} />
                </button>
              )}
            </li>
          ))}
        </ol>
        {order.length < 3 && (
          <button
            className="act4 row4"
            onClick={() => setOrder([...order, stops.findIndex((_, i) => !order.includes(i))])}
          >
            <Plus size={18} />
            Add Stop · {stops.find((_, i) => !order.includes(i))?.name}
          </button>
        )}
      </div>
    </Surface>
  )
}

const scenes = [
  { name: 'Location', x: 20, photo: portoRiverCover, note: 'Walk the waterfront', color: '#ffdea1' },
  { name: 'Architecture', x: 228, photo: portoFacadeCover, note: 'Look for warm stone', color: '#beddf8' },
  { name: 'Interiors', x: 436, photo: portoDiningCover, note: 'Follow the window light', color: '#d6ecae' },
]

export function BoardScenes() {
  const [scene, setScene] = useState(0)
  const current = scenes[scene]
  return (
    <Surface
      title="Freeform scenes"
      css={`
        .apple4 .board4 {
          display: block;
          width: 100%;
          height: clamp(150px, 46cqi, 245px);
          background-color: var(--group);
          background-image: radial-gradient(var(--line) 1px, transparent 1px);
          background-size: 10px 10px;
          border-radius: 12px;
        }
        .apple4 .sceneNav4 {
          border-radius: 24px;
          background: var(--group);
          padding: 0 5px;
        }
        .apple4 .sceneNav4 output {
          font-size: 13px;
          min-width: 44px;
          text-align: center;
        }
      `}
    >
      <div className="pad4 stack4">
        <h2>Porto field board</h2>
        <svg
          className="board4"
          role="img"
          aria-label={current?.name ?? 'All scenes'}
          viewBox={current ? `${current.x - 10} 5 197 145` : '0 0 640 155'}
        >
          {scenes.map((s) => (
            <g key={s.name} transform={`translate(${s.x} 16)`}>
              <image href={s.photo} width="134" height="93" preserveAspectRatio="xMidYMid slice" />
              <g transform="translate(91 73) rotate(-4)">
                <rect width="80" height="44" fill={s.color} />
                <text x="7" y="17" fontSize="9" fill="#272521">
                  {s.note.split(' ').slice(0, 2).join(' ')}
                </text>
                <text x="7" y="29" fontSize="9" fill="#272521">
                  {s.note.split(' ').slice(2).join(' ')}
                </text>
              </g>
              <text y="110" fill="var(--ink)" fontSize="11" fontWeight="650">
                {s.name}
              </text>
            </g>
          ))}
        </svg>
        <div className="bar4">
          <label className="row4">
            <GalleryHorizontalEnd size={18} />
            <select aria-label="Saved scene" value={scene} onChange={(e) => setScene(+e.target.value)}>
              <option value={-1}>Entire Board</option>
              {scenes.map((s, i) => (
                <option key={s.name} value={i}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>
          <div className="sceneNav4 row4">
            <button
              className="icon4"
              aria-label="Previous scene"
              disabled={scene <= 0}
              onClick={() => setScene(scene - 1)}
            >
              <ChevronLeft size={19} />
            </button>
            <output>{scene < 0 ? 'Scenes' : scene + 1 + ' / 3'}</output>
            <button
              className="icon4"
              aria-label="Next scene"
              disabled={scene === 2}
              onClick={() => setScene(scene + 1)}
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </div>
      </div>
    </Surface>
  )
}

const slides = [
  { title: 'Porto', subtitle: 'Field notes', image: portoRiverCover },
  { title: 'The waterfront', subtitle: '01 / River', image: portoRiverCover },
  { title: 'Street level', subtitle: '02 / Architecture', image: portoFacadeCover },
  { title: 'At the table', subtitle: '03 / Interiors', image: portoDiningCover },
]

export function LightTable() {
  const [order, setOrder] = useState([0, 1, 2, 3])
  const [selected, setSelected] = useState(0)
  const dragged = useRef<number | null>(null)
  const index = order.indexOf(selected)
  function place(id: number, target: number) {
    const next = order.filter((item) => item !== id)
    next.splice(target, 0, id)
    setOrder(next)
    setSelected(id)
  }
  return (
    <Surface
      title="Keynote light table"
      css={`
        .apple4 .lightTable4 {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
          padding: 12px;
          border-radius: 12px;
          background: var(--group);
        }
        .apple4 .slide4 {
          text-align: left;
          min-width: 0;
        }
        .apple4 .slideArt4 {
          aspect-ratio: 16/9;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 8%;
          border-radius: 3px;
          overflow: hidden;
          background-size: cover;
          background-position: center;
          color: white;
        }
        .apple4 .slide4[aria-pressed='true'] .slideArt4 {
          outline: 3px solid var(--blue);
          outline-offset: 2px;
        }
        .apple4 .slideArt4 b {
          font:
            600 clamp(13px, 4.6cqi, 25px)/1.1 Georgia,
            serif;
        }
        .apple4 .slideArt4 em {
          font:
            500 10px/1.4 -apple-system,
            sans-serif;
        }
        .apple4 .slide4 small {
          display: block;
          text-align: center;
          padding-top: 5px;
          font-variant-numeric: tabular-nums;
        }
      `}
    >
      <div className="pad4 stack4">
        <div className="bar4">
          <h2>Light Table</h2>
          <Grid2X2 size={19} />
        </div>
        <div className="lightTable4">
          {order.map((id, i) => (
            <button
              key={id}
              className="slide4"
              draggable
              aria-label={'Slide ' + (i + 1) + ': ' + slides[id].title}
              aria-pressed={selected === id}
              onClick={() => setSelected(id)}
              onDragStart={(e) => {
                dragged.current = id
                e.dataTransfer.setData('text/plain', String(id))
              }}
              onDragEnd={() => {
                dragged.current = null
              }}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault()
                if (dragged.current !== null) place(dragged.current, i)
                dragged.current = null
              }}
            >
              <span
                className="slideArt4"
                style={{
                  backgroundImage: `linear-gradient(0deg,#000b,transparent),url("${slides[id].image}")`,
                }}
              >
                <em>{slides[id].subtitle}</em>
                <b>{slides[id].title}</b>
              </span>
              <small>{i + 1}</small>
            </button>
          ))}
        </div>
        <div className="bar4">
          <output>
            Slide {index + 1} of {order.length}
          </output>
          <div className="row4">
            <button
              className="icon4"
              aria-label="Move slide earlier"
              disabled={index === 0}
              onClick={() => place(selected, index - 1)}
            >
              <ArrowLeft size={18} />
            </button>
            <button
              className="icon4"
              aria-label="Move slide later"
              disabled={index === order.length - 1}
              onClick={() => place(selected, index + 1)}
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </Surface>
  )
}

const glyphs = [
  ['Æ', 'Latin capital letter AE'],
  ['Œ', 'Latin capital ligature OE'],
  ['Å', 'Latin capital letter A with ring above'],
  ['Ç', 'Latin capital letter C with cedilla'],
  ['ß', 'Latin small letter sharp S'],
  ['ø', 'Latin small letter O with stroke'],
  ['ñ', 'Latin small letter N with tilde'],
  ['é', 'Latin small letter E with acute'],
  ['¶', 'Pilcrow sign'],
  ['§', 'Section sign'],
  ['†', 'Dagger'],
  ['‡', 'Double dagger'],
  ['©', 'Copyright sign'],
  ['®', 'Registered sign'],
  ['¿', 'Inverted question mark'],
  ['¡', 'Inverted exclamation mark'],
]

export function FontRepertoire() {
  const [index, setIndex] = useState(0)
  const [family, setFamily] = useState('Georgia')
  const [glyph, name] = glyphs[index]
  return (
    <Surface
      title="Font Book repertoire"
      css={`
        .apple4 .repertoire4 {
          display: grid;
          grid-template-columns: repeat(8, minmax(0, 1fr));
          border-radius: 10px;
          background: var(--group);
          padding: 4px;
        }
        .apple4 .repertoire4 button {
          min-height: 44px;
          font-size: 24px;
          font-family: inherit;
        }
        .apple4 .repertoire4 [aria-pressed='true'] {
          background: var(--blue);
          color: var(--paper);
          border-radius: 6px;
        }
        .apple4 .glyph4 {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .apple4 .glyph4 b {
          font-size: 76px;
          line-height: 1.12;
          font-weight: 400;
          color: var(--ink);
        }
        .apple4 .glyph4 output {
          display: block;
          color: var(--sub);
          font:
            12px/1.5 ui-monospace,
            monospace;
        }
      `}
    >
      <div className="pad4 stack4">
        <div className="bar4">
          <h2>Repertoire</h2>
          <select aria-label="Font family" value={family} onChange={(e) => setFamily(e.target.value)}>
            {['Georgia', 'Helvetica', 'Menlo'].map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </div>
        <div className="glyph4">
          <b style={{ fontFamily: family }}>{glyph}</b>
          <div>
            <h3>{name}</h3>
            <output>U+{glyph.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')}</output>
          </div>
        </div>
        <div className="repertoire4" style={{ fontFamily: family }}>
          {glyphs.map(([g, n], i) => (
            <button key={g} aria-label={n} aria-pressed={index === i} onClick={() => setIndex(i)}>
              {g}
            </button>
          ))}
        </div>
      </div>
    </Surface>
  )
}

const pixelColors = ['#8488b1', '#d19fb7', '#f6baa5', '#ffdc9c', '#716683', '#514e70', '#383e5c']
const pixelField = [
  '0000000000000000',
  '0000001111000000',
  '1111111222111111',
  '2222222333222222',
  '2222422333224222',
  '2244442222244422',
  '4444554444455444',
  '4555555445555544',
  '5556655555566655',
  '6666666666666666',
]

export function PixelMeter() {
  const [point, setPoint] = useState({ x: 8, y: 4 })
  const [radius, setRadius] = useState(0)
  const [format, setFormat] = useState('Decimal')
  const left = Math.max(0, point.x - radius),
    top = Math.max(0, point.y - radius)
  const right = Math.min(15, point.x + radius),
    bottom = Math.min(9, point.y + radius)
  const rgb = [0, 0, 0]
  for (let y = top; y <= bottom; y++)
    for (let x = left; x <= right; x++) {
      const pixel = pixelColors[Number(pixelField[y][x])]
      rgb.forEach((_, i) => {
        rgb[i] += parseInt(pixel.slice(1 + i * 2, 3 + i * 2), 16)
      })
    }
  const average = rgb.map((v) => Math.round(v / ((right - left + 1) * (bottom - top + 1))))
  function position(x: number, y: number) {
    setPoint({ x: Math.min(15, Math.max(0, x)), y: Math.min(9, Math.max(0, y)) })
  }
  function sampleAt(event: PointerEvent<SVGSVGElement>) {
    const box = event.currentTarget.getBoundingClientRect()
    position(
      Math.floor(((event.clientX - box.left) * 16) / box.width),
      Math.floor(((event.clientY - box.top) * 10) / box.height),
    )
  }
  return (
    <Surface
      title="Digital Color Meter"
      css={`
        .apple4 .meter4 {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          gap: 14px;
          align-items: center;
        }
        .apple4 .pixel4 {
          width: 100%;
          aspect-ratio: 16/10;
          cursor: crosshair;
          touch-action: none;
          display: block;
        }
        .apple4 .channels4 {
          display: grid;
          gap: 4px;
          min-width: 62px;
          font:
            14px/1.5 ui-monospace,
            monospace;
        }
        .apple4 .swatch4 {
          height: 25px;
          border: 1px solid var(--line);
          border-radius: 5px;
          margin-bottom: 3px;
        }
        .apple4 .aperture4 {
          display: grid;
          grid-template-columns: 1fr auto;
          align-items: center;
        }
        .apple4 .aperture4 input {
          grid-column: 1/-1;
          width: 100%;
          margin: 0;
        }
      `}
    >
      <div className="pad4 stack4">
        <div className="bar4">
          <h2>Digital Color Meter</h2>
          <Crosshair size={20} />
        </div>
        <div className="meter4">
          <svg
            className="pixel4"
            viewBox="0 0 160 100"
            tabIndex={0}
            role="group"
            aria-label="Sample pixels, use arrow keys to move"
            onPointerMove={sampleAt}
            onPointerDown={sampleAt}
            onKeyDown={(e) => {
              const delta: Record<string, number[]> = {
                ArrowLeft: [-1, 0],
                ArrowRight: [1, 0],
                ArrowUp: [0, -1],
                ArrowDown: [0, 1],
              }
              if (delta[e.key]) {
                e.preventDefault()
                position(point.x + delta[e.key][0], point.y + delta[e.key][1])
              }
            }}
          >
            {pixelField.map((row, y) =>
              [...row].map((v, x) => (
                <rect key={y * 16 + x} x={x * 10} y={y * 10} width="10" height="10" fill={pixelColors[+v]} />
              )),
            )}
            {[2.4, 1].map((width, i) => (
              <rect
                key={width}
                x={left * 10 + 1}
                y={top * 10 + 1}
                width={(right - left + 1) * 10 - 2}
                height={(bottom - top + 1) * 10 - 2}
                fill="none"
                stroke={i ? 'white' : '#13131b'}
                strokeWidth={width}
              />
            ))}
          </svg>
          <div className="channels4">
            <div className="swatch4" style={{ backgroundColor: 'rgb(' + average.join(',') + ')' }} />
            {average.map((v, i) => (
              <output key={i}>
                {'RGB'[i]} {format === 'Decimal' ? v : '0x' + v.toString(16).toUpperCase().padStart(2, '0')}
              </output>
            ))}
          </div>
        </div>
        <label className="aperture4">
          Aperture Size
          <output>
            {radius * 2 + 1} × {radius * 2 + 1}
          </output>
          <input
            aria-label="Aperture size"
            type="range"
            min="0"
            max="2"
            value={radius}
            onChange={(e) => setRadius(+e.target.value)}
          />
        </label>
        <label className="bar4">
          Display Values
          <select value={format} onChange={(e) => setFormat(e.target.value)}>
            <option>Decimal</option>
            <option>Hexadecimal</option>
          </select>
        </label>
      </div>
    </Surface>
  )
}

const initialProse =
  'At dawn the river was still. The first ferry crossed beneath the iron bridge.\n\nAlong the quay, blue shutters opened one by one.'

export function PagesWordCount() {
  const [draft, setDraft] = useState(initialProse)
  const [selection, setSelection] = useState([0, 0])
  const [metric, setMetric] = useState('Words')
  const excerpt = draft.slice(selection[0], selection[1])
  const sample = excerpt || draft
  const counts: Record<string, number> = {
    Words: sample.trim().split(/\s+/u).filter(Boolean).length,
    'Characters without spaces': [...sample.replace(/\s/gu, '')].length,
    'Characters with spaces': [...sample.replace(/[\r\n]/gu, '')].length,
    Paragraphs: sample.split(/\n/u).filter((line) => line.trim()).length,
  }
  return (
    <Surface
      title="Pages word count"
      css={`
        .apple4 .manuscript4 {
          border: 1px solid var(--line);
          border-radius: 4px;
          background: var(--paper);
          padding: clamp(16px, 6cqi, 32px);
          box-shadow: 0 2px 6px #0001;
        }
        .apple4 .manuscript4 h3 {
          font:
            600 clamp(22px, 7cqi, 35px)/1.15 Georgia,
            serif;
          margin-bottom: 12px;
        }
        .apple4 .manuscript4 textarea {
          resize: vertical;
          display: block;
          width: 100%;
          background: none;
          border: 0;
          padding: 1px;
          line-height: 1.55;
          font-family: Georgia, serif;
        }
        .apple4 .counter4 {
          display: flex;
          align-items: center;
          justify-self: center;
          gap: 5px;
          border-radius: 16px;
          padding: 4px 9px;
          background: var(--group);
          border: 1px solid var(--line);
          max-width: 100%;
        }
        .apple4 .counter4 select {
          border: 0;
          background: transparent;
          font-size: 13px;
        }
        .apple4 .counter4 output {
          font-weight: 650;
        }
      `}
    >
      <div className="pad4 stack4">
        <div className="bar4">
          <h2>Field Journal</h2>
          <BookOpen size={20} />
        </div>
        <div className="manuscript4">
          <h3>Along the Douro</h3>
          <textarea
            rows={6}
            aria-label="Document body"
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value)
              setSelection([e.target.selectionStart, e.target.selectionEnd])
            }}
            onSelect={(e) => setSelection([e.currentTarget.selectionStart, e.currentTarget.selectionEnd])}
          />
        </div>
        <div className="counter4">
          <TextCursorInput size={15} />
          <output aria-label={excerpt ? 'Selection count' : 'Document count'}>{counts[metric]}</output>
          <select aria-label="Document statistic" value={metric} onChange={(e) => setMetric(e.target.value)}>
            {Object.keys(counts).map((key) => (
              <option key={key}>{key}</option>
            ))}
          </select>
        </div>
      </div>
    </Surface>
  )
}

const tracks = [
  { name: 'Kick', color: '#ff9363', initial: [0, 4, 8, 12] },
  { name: 'Snare', color: '#eaa4df', initial: [4, 12] },
  { name: 'Hi-hat', color: '#7ddbd5', initial: [0, 2, 4, 6, 8, 10, 12, 14] },
]

function strike(context: AudioContext, track: number) {
  const now = context.currentTime
  const gain = context.createGain()
  gain.connect(context.destination)
  const duration = [0.18, 0.11, 0.05][track]
  gain.gain.setValueAtTime([0.22, 0.12, 0.065][track], now)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
  if (track === 0) {
    const oscillator = context.createOscillator()
    oscillator.frequency.setValueAtTime(130, now)
    oscillator.frequency.exponentialRampToValueAtTime(42, now + duration)
    oscillator.connect(gain)
    oscillator.start(now)
    oscillator.stop(now + duration)
  } else {
    const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate)
    const samples = buffer.getChannelData(0)
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
    const noise = context.createBufferSource(),
      filter = context.createBiquadFilter()
    filter.type = 'highpass'
    filter.frequency.value = track === 1 ? 850 : 7000
    noise.buffer = buffer
    noise.connect(filter)
    filter.connect(gain)
    noise.start(now)
  }
}

export function DrumSequencer() {
  const [pattern, setPattern] = useState(() =>
    tracks.map((t) => Array.from({ length: 16 }, (_, i) => t.initial.includes(i))),
  )
  const [playing, setPlaying] = useState(false)
  const [step, setStep] = useState(-1)
  const [tempo, setTempo] = useState(100)
  const [audioError, setAudioError] = useState('')
  const audio = useRef<AudioContext | null>(null)
  const activePattern = useRef(pattern)
  const position = useRef(0)
  useEffect(() => {
    activePattern.current = pattern
  }, [pattern])
  useEffect(
    () => () => {
      if (audio.current) void audio.current.close()
    },
    [],
  )
  useEffect(() => {
    if (!playing) return
    function tick() {
      const next = position.current
      setStep(next)
      activePattern.current.forEach((row, i) => {
        if (row[next] && audio.current) strike(audio.current, i)
      })
      position.current = (next + 1) % 16
    }
    tick()
    const timer = window.setInterval(tick, 60000 / tempo / 4)
    return () => window.clearInterval(timer)
  }, [playing, tempo])
  async function preview() {
    if (playing) {
      setPlaying(false)
      setStep(-1)
      return
    }
    try {
      const context = audio.current ?? new AudioContext()
      audio.current = context
      await context.resume()
      if (context.state === 'running') {
        position.current = 0
        setAudioError('')
        setPlaying(true)
      }
    } catch {
      setAudioError('Audio preview unavailable in this browser.')
    }
  }
  return (
    <Surface
      title="Logic Pro step sequencer"
      css={`
        .apple4 .logic4 {
          border-radius: 18px;
          background: light-dark(#f4f4f6, #252528);
        }
        .apple4 .steps4 {
          display: grid;
          gap: 6px;
          background: #252529;
          border-radius: 9px;
          padding: 12px 8px;
          color: #f4f4f7;
        }
        .apple4 .track4 {
          display: grid;
          grid-template-columns: repeat(16, minmax(0, 1fr));
          gap: 2px;
        }
        .apple4 .track4 b {
          grid-column: 1/-1;
          font-size: 12px;
          font-weight: 550;
        }
        .apple4 .track4 button {
          min-height: 31px;
          border-radius: 3px;
          background: #46464c;
        }
        .apple4 .track4 button:nth-of-type(8n + 5),
        .apple4 .track4 button:nth-of-type(8n + 6),
        .apple4 .track4 button:nth-of-type(8n + 7),
        .apple4 .track4 button:nth-of-type(8n + 8) {
          background: #56565d;
        }
        .apple4 .track4 button[data-current='true'] {
          outline: 2px solid white;
          outline-offset: -2px;
        }
      `}
    >
      <div className="logic4 pad4 stack4">
        <div className="bar4">
          <h2>Step Sequencer</h2>
          <SlidersHorizontal size={18} />
        </div>
        <div className="steps4">
          {tracks.map((t, row) => (
            <div key={t.name} className="track4" role="group" aria-label={t.name}>
              <b>{t.name}</b>
              {pattern[row].map((on, col) => (
                <button
                  key={col}
                  aria-label={t.name + ' step ' + (col + 1)}
                  aria-pressed={on}
                  data-current={step === col}
                  style={on ? { background: t.color } : undefined}
                  onClick={() =>
                    setPattern((prev) =>
                      prev.map((line, r) => (r === row ? line.map((v, c) => (c === col ? !v : v)) : line)),
                    )
                  }
                />
              ))}
            </div>
          ))}
        </div>
        <div className="bar4">
          <button className="act4 row4" aria-pressed={playing} onClick={preview}>
            {playing ? <Pause size={18} /> : <Play size={18} />}Pattern Preview
          </button>
          <label className="row4">
            <select aria-label="Tempo" value={tempo} onChange={(e) => setTempo(+e.target.value)}>
              {[80, 100, 120, 140].map((bpm) => (
                <option key={bpm}>{bpm}</option>
              ))}
            </select>
            BPM
          </label>
        </div>
        {audioError && <p role="status">{audioError}</p>}
      </div>
    </Surface>
  )
}

const watchColors = [
  { name: 'Sunset', hour: '#ff6e50', minute: '#ffad34' },
  { name: 'Seafoam', hour: '#65decb', minute: '#55a7fc' },
  { name: 'Lilac', hour: '#c795fc', minute: '#f991cb' },
  { name: 'White', hour: '#fff', minute: '#fff' },
]

export function NumeralsDuo() {
  const [palette, setPalette] = useState(0)
  const [style, setStyle] = useState('Filled')
  const colors = watchColors[palette]
  return (
    <Surface
      title="Numerals Duo face gallery"
      css={`
        .apple4 .face4 {
          background: var(--group);
          border-radius: 14px;
          display: grid;
          place-items: center;
          padding: 14px;
        }
        .apple4 .watch4 {
          width: min(43%, 145px);
          min-width: 110px;
          background: #050505;
          border: 5px solid #363639;
          border-radius: 25%;
          box-shadow:
            inset 0 0 0 1px #666,
            0 2px 5px #0003;
        }
        .apple4 .chips4 {
          display: flex;
          gap: 2px;
        }
        .apple4 .chips4 button {
          width: 39px;
          height: 44px;
          display: grid;
          place-items: center;
        }
        .apple4 .chips4 span {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          border: 1px solid #8886;
        }
        .apple4 .chips4 button[aria-pressed='true'] span {
          outline: 2px solid var(--blue);
          outline-offset: 3px;
        }
      `}
    >
      <div className="pad4 stack4">
        <h2>Numerals Duo</h2>
        <div className="face4">
          <svg
            viewBox="0 0 128 150"
            className="watch4"
            role="img"
            aria-label={'10:09, ' + colors.name + ', ' + style}
          >
            {['10', '09'].map((digits, i) => {
              const outline = style === 'Outline' || (style === 'Hybrid' && i === 0)
              const ink = i === 0 ? colors.hour : colors.minute
              return (
                <text
                  key={digits}
                  x="64"
                  y={i === 0 ? 73 : 137}
                  textAnchor="middle"
                  fontFamily="-apple-system, Helvetica Neue, sans-serif"
                  fontSize="84"
                  fontWeight="900"
                  textLength="111"
                  lengthAdjust="spacingAndGlyphs"
                  fill={outline ? 'none' : ink}
                  stroke={ink}
                  strokeWidth={outline ? 1.6 : 0.5}
                >
                  {digits}
                </text>
              )
            })}
          </svg>
        </div>
        <div className="bar4">
          <div>
            <h3>Color</h3>
            <small>{colors.name}</small>
          </div>
          <div className="chips4" role="group" aria-label="Face color">
            {watchColors.map((c, i) => (
              <button
                key={c.name}
                aria-label={c.name}
                aria-pressed={i === palette}
                onClick={() => setPalette(i)}
              >
                <span style={{ background: `linear-gradient(135deg,${c.hour} 50%,${c.minute} 50%)` }} />
              </button>
            ))}
          </div>
        </div>
        <div className="segment4" role="group" aria-label="Numeral style">
          {['Filled', 'Hybrid', 'Outline'].map((s) => (
            <button key={s} aria-pressed={style === s} onClick={() => setStyle(s)}>
              {s}
            </button>
          ))}
        </div>
      </div>
    </Surface>
  )
}

const inbox = [
  { from: 'Nina Cruz', subject: 'Porto contact sheets', flagged: true },
  { from: 'Ana Lima', subject: 'Porto shoot schedule', flagged: false },
  { from: 'Owen Ford', subject: 'Print proof ready', flagged: true },
  { from: 'Ana Lima', subject: 'Friday lunch', flagged: false },
]
type MailRule = { id: number; field: string; value: string }

export function SmartMailbox() {
  const [rules, setRules] = useState<MailRule[]>([
    { id: 0, field: 'Subject', value: 'Porto' },
    { id: 1, field: 'Flagged', value: '' },
  ])
  const nextId = useRef(2)
  const [scope, setScope] = useState('all')
  const [editing, setEditing] = useState(false)
  const [saved, setSaved] = useState({ rules, scope })
  function update(id: number, patch: Partial<MailRule>) {
    setRules(rules.map((r) => (r.id === id ? { ...r, ...patch } : r)))
  }
  const matches = inbox.filter((message) => {
    const checks = saved.rules.map((r) =>
      r.field === 'Flagged'
        ? message.flagged
        : (r.field === 'From' ? message.from : message.subject)
            .toLowerCase()
            .includes(r.value.trim().toLowerCase()),
    )
    return saved.scope === 'all' ? checks.every(Boolean) : checks.some(Boolean)
  })
  return (
    <Surface
      title="Mail smart mailbox"
      css={`
        .apple4 .mailRule4 {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          align-items: center;
          padding: 6px 0;
        }
        .apple4 .mailRule4 input {
          flex: 1 1 72px;
          width: 72px;
        }
        .apple4 .mailRule4 select {
          max-width: 100%;
        }
        .apple4 .mailRule4 button {
          width: 30px;
        }
        .apple4 .mailItem4 {
          padding: 9px 0;
          display: flex;
          gap: 10px;
          align-items: center;
        }
        .apple4 .mailItem4 strong {
          font-size: 14px;
        }
        .apple4 .mailItem4 p {
          font-size: 14px;
          color: var(--sub);
        }
        .apple4 .mailItem4 svg:last-child {
          margin-left: auto;
          color: #d47708;
        }
      `}
    >
      <div className="pad4 stack4">
        <div className="bar4">
          <h2>{editing ? 'Mailbox Rules' : 'Shoot desk'}</h2>
          {editing ? (
            <ListFilter size={19} />
          ) : (
            <button
              className="act4"
              onClick={() => {
                setRules(saved.rules)
                setScope(saved.scope)
                setEditing(true)
              }}
            >
              Edit Rules
            </button>
          )}
        </div>
        {editing ? (
          <>
            <label className="row4">
              Match{' '}
              <select value={scope} onChange={(e) => setScope(e.target.value)}>
                <option>all</option>
                <option>any</option>
              </select>{' '}
              conditions
            </label>
            <div className="group4">
              {rules.map((r, i) => (
                <div className="line4 mailRule4" key={r.id}>
                  <select
                    aria-label={'Condition ' + (i + 1)}
                    value={r.field}
                    onChange={(e) => update(r.id, { field: e.target.value, value: '' })}
                  >
                    <option>Subject</option>
                    <option>From</option>
                    <option>Flagged</option>
                  </select>
                  {r.field !== 'Flagged' && (
                    <>
                      <small>contains</small>
                      <input
                        aria-label={'Match text ' + (i + 1)}
                        type="text"
                        value={r.value}
                        onChange={(e) => update(r.id, { value: e.target.value })}
                      />
                    </>
                  )}
                  <button
                    className="icon4"
                    aria-label={'Remove condition ' + (i + 1)}
                    disabled={rules.length === 1}
                    onClick={() => setRules(rules.filter((rule) => rule.id !== r.id))}
                  >
                    <Minus size={15} />
                  </button>
                </div>
              ))}
            </div>
            <div className="bar4">
              <button
                className="act4"
                onClick={() => setRules([...rules, { id: nextId.current++, field: 'From', value: '' }])}
              >
                Add Condition
              </button>
              <div className="row4">
                <button className="act4" onClick={() => setEditing(false)}>
                  Cancel
                </button>
                <button
                  className="act4"
                  disabled={rules.some((r) => r.field !== 'Flagged' && !r.value.trim())}
                  onClick={() => {
                    setSaved({ rules, scope })
                    setEditing(false)
                  }}
                >
                  OK
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="row4">
              <Mail size={16} />
              <small>
                Smart Mailbox · {matches.length} {matches.length === 1 ? 'message' : 'messages'}
              </small>
            </div>
            <div className="group4">
              {matches.length ? (
                matches.map((m) => (
                  <div key={m.subject} className="line4 mailItem4">
                    <div>
                      <strong>{m.from}</strong>
                      <p>{m.subject}</p>
                    </div>
                    {m.flagged && <Flag size={15} aria-label="Flagged" />}
                  </div>
                ))
              ) : (
                <p className="line4 row4">No matching messages</p>
              )}
            </div>
          </>
        )}
      </div>
    </Surface>
  )
}

const corners = ['Top left', 'Top right', 'Bottom left', 'Bottom right']
const cornerActions = ['None', 'Mission Control', 'Desktop', 'Quick Note', 'Notification Center']

export function HotCorners() {
  const [settings, setSettings] = useState(['Mission Control', 'None', 'Desktop', 'Quick Note'])
  const [draft, setDraft] = useState(settings)
  const [editing, setEditing] = useState(false)
  const [active, setActive] = useState('Desktop')
  function activate(i: number) {
    if (settings[i] !== 'None') setActive(settings[i])
  }
  return (
    <Surface
      title="Desktop hot corners"
      css={`
        .apple4 .screen4 {
          position: relative;
          isolation: isolate;
          aspect-ratio: 16/9;
          border: 5px solid #323234;
          border-radius: 12px;
          background: #485744 center / cover;
          color: #fff;
          overflow: hidden;
        }
        .apple4 .screen4:before {
          content: '';
          position: absolute;
          inset: 0;
          z-index: -1;
          background: #10182829;
        }
        .apple4 .corner4 {
          position: absolute;
          width: 44px;
          height: 44px;
          color: white;
          display: grid;
          place-items: center;
        }
        .apple4 .corner4 i {
          display: block;
          width: 14px;
          height: 14px;
          border: solid white;
          border-width: 2px 0 0 2px;
          filter: drop-shadow(0 1px 2px #000);
        }
        .apple4 .corner4:focus-visible {
          outline-offset: -4px;
        }
        .apple4 .corner4:hover {
          background: #fff2;
        }
        .apple4 .screenContent4 {
          position: absolute;
          inset: 24% 13%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          pointer-events: none;
        }
        .apple4 .window4 {
          align-self: stretch;
          flex: 1;
          min-width: 0;
          border-radius: 5px;
          background: #f6f5f1;
          color: #302d30;
          overflow: hidden;
          box-shadow: 0 2px 5px #0004;
          border-top: 6px solid #b9b8be;
          display: grid;
          place-items: center;
        }
        .apple4 .window4 img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .apple4 .note4,
        .apple4 .notice4 {
          padding: 10px;
          border-radius: 8px;
          font-size: 13px;
          background: #ffe99f;
          color: #3c3529;
        }
        .apple4 .notice4 {
          background: #f5f5f5ea;
          color: #242426;
        }
        .apple4 .cornerGrid4 {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
        }
        .apple4 .cornerGrid4 label {
          display: grid;
          gap: 4px;
        }
      `}
    >
      <div className="pad4 stack4">
        <div className="bar4">
          <h2>Hot Corners</h2>
          <Monitor size={20} />
        </div>
        <div className="screen4" style={{ backgroundImage: `url("${portoRiverCover}")` }}>
          <div className="screenContent4">
            {active === 'Mission Control' && (
              <>
                <div className="window4">
                  <img src={portoFacadeCover} alt="Photos window" />
                </div>
                <div className="window4">
                  <Mail size={27} />
                </div>
              </>
            )}
            {active === 'Quick Note' && (
              <div className="note4">
                <StickyNote size={16} /> Quick Note
              </div>
            )}
            {active === 'Notification Center' && (
              <div className="notice4">
                Calendar
                <br />
                <b>Location scout · 10:00</b>
              </div>
            )}
          </div>
          {corners.map((c, i) => (
            <button
              key={c}
              className="corner4"
              aria-label={c + ': ' + settings[i]}
              disabled={editing || settings[i] === 'None'}
              onPointerEnter={() => {
                if (!editing) activate(i)
              }}
              onClick={() => activate(i)}
              style={{ [i % 2 ? 'right' : 'left']: 0, [i < 2 ? 'top' : 'bottom']: 0 }}
            >
              <i style={{ transform: `rotate(${[0, 90, 270, 180][i]}deg)` }} />
            </button>
          ))}
        </div>
        {editing ? (
          <>
            <div className="cornerGrid4">
              {corners.map((c, i) => (
                <label key={c}>
                  <small>{c}</small>
                  <select
                    value={draft[i]}
                    onChange={(e) => setDraft(draft.map((v, j) => (j === i ? e.target.value : v)))}
                  >
                    {cornerActions.map((a) => (
                      <option key={a}>{a}</option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
            <div className="bar4">
              <button className="act4" onClick={() => setEditing(false)}>
                Cancel
              </button>
              <button
                className="act4"
                onClick={() => {
                  setSettings(draft)
                  setActive('Desktop')
                  setEditing(false)
                }}
              >
                Done
              </button>
            </div>
          </>
        ) : (
          <div className="bar4">
            <output>{active}</output>
            <button
              className="act4"
              onClick={() => {
                setDraft(settings)
                setEditing(true)
              }}
            >
              Edit Corners
            </button>
          </div>
        )}
      </div>
    </Surface>
  )
}
