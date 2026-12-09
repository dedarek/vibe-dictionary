import React, { useState } from 'react'
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, ComposedChart, Funnel,
  FunnelChart, LabelList, Line, LineChart, Pie, PieChart, PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar,
  RadarChart, RadialBar, RadialBarChart, ReferenceLine, ResponsiveContainer,
  Sankey, Scatter, ScatterChart, Tooltip, usePlotArea, XAxis, YAxis, ZAxis,
} from 'recharts'

const accent = 'var(--chart-accent)'
const secondary = 'var(--chart-secondary)'
const comparison = 'var(--chart-comparison)'
const grid = 'var(--chart-grid)'
const ink = 'var(--chart-ink)'
const compact = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 })
const ticks = { axisLine: false, tickLine: false, tick: { fill: ink, fontSize: 10 }, tickMargin: 7 }
const chartMargin = { top: 8, right: 12, bottom: 2, left: 0 }
const tooltip = {
  contentStyle: {
    backgroundColor: 'var(--chart-paper)',
    border: `1px solid ${grid}`,
    borderRadius: 8,
    boxShadow: '0 4px 16px rgb(0 0 0 / .10)',
    color: 'var(--chart-title)',
    fontSize: 11,
    padding: '6px 9px',
  },
  itemStyle: { color: 'var(--chart-title)', padding: '2px 0' },
  labelStyle: { color: ink },
  cursor: { stroke: comparison, fill: grid, fillOpacity: 0.55 },
  isAnimationActive: false,
} as const

function ChartPanel({ title, actions, children }: {
  title: string
  actions?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <figure aria-label={title} className="flex h-full w-full min-w-0 flex-col gap-2 bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 px-3 pb-3 pt-10 text-zinc-900 in-[html.dark]:text-zinc-100 [--chart-paper:var(--color-white)] [--chart-title:var(--color-zinc-900)] [--chart-ink:var(--color-zinc-600)] [--chart-grid:var(--color-zinc-200)] [--chart-accent:var(--color-indigo-600)] [--chart-secondary:var(--color-teal-600)] [--chart-comparison:var(--color-zinc-400)] in-[html.dark]:[--chart-paper:var(--color-zinc-900)] in-[html.dark]:[--chart-title:var(--color-zinc-100)] in-[html.dark]:[--chart-ink:var(--color-zinc-400)] in-[html.dark]:[--chart-grid:var(--color-zinc-800)] in-[html.dark]:[--chart-accent:var(--color-indigo-400)] in-[html.dark]:[--chart-secondary:var(--color-teal-400)] in-[html.dark]:[--chart-comparison:var(--color-zinc-500)]">
      <figcaption className="flex min-h-7 flex-wrap items-center justify-between gap-x-2 px-1">
        <span className="text-xs font-semibold tracking-tight">{title}</span>
        {actions}
      </figcaption>
      {children}
    </figure>
  )
}

function Plot({ children }: { children: React.ReactElement }) {
  return (
    <div className="min-h-0 min-w-0 flex-1">
      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
        {children}
      </ResponsiveContainer>
    </div>
  )
}

function ChartSwitch({ label, pressed, onClick }: {
  label: string
  pressed: boolean
  onClick: () => void
}) {
  return (
    <button type="button" aria-pressed={pressed} onClick={onClick} className="cursor-pointer rounded-md border border-zinc-200 bg-white px-2 py-1 text-[11px] font-medium text-zinc-700 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-indigo-500 aria-pressed:border-indigo-300 aria-pressed:text-indigo-700 in-[html.dark]:border-zinc-800 in-[html.dark]:bg-zinc-900 in-[html.dark]:text-zinc-300 in-[html.dark]:hover:bg-zinc-800 in-[html.dark]:aria-pressed:border-indigo-500 in-[html.dark]:aria-pressed:text-indigo-300">
      {label}
    </button>
  )
}

const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const daily = [42, 56, 63, 58, 71, 54, 50].map((input, i) => ({
  day: weekdays[i], input, output: [16, 20, 23, 22, 27, 18, 17][i],
  p95: [440, 372, 405, 348, 318, 340, 290][i],
  requests: [18_200, 22_870, 24_350, 21_500, 28_710, 15_920, 13_640][i],
  steps: [6420, 8180, 7460, 10540, 8940, 11730, 9470][i],
}))

export const RevenueChartDemo = React.memo(() => {
  const [quarter, setQuarter] = useState(false)
  const data = (quarter ? ['Apr', 'May', 'Jun'] : ['Jan', 'Feb', 'Mar']).map((month, i) => ({
    month, mrr: (quarter ? [59, 66, 74] : [42, 49, 54])[i], prior: (quarter ? [40, 44, 48] : [31, 32, 37])[i],
  }))
  return (
    <ChartPanel title="Monthly recurring revenue" actions={<ChartSwitch label="Q2" pressed={quarter} onClick={() => setQuarter(!quarter)} />}>
      <Plot>
        <AreaChart data={data} margin={chartMargin}>
          <CartesianGrid stroke={grid} vertical={false} />
          <XAxis dataKey="month" {...ticks} />
          <YAxis width={42} unit="k" tickFormatter={(value: number) => `$${value}`} {...ticks} />
          <Tooltip {...tooltip} formatter={(value) => `$${value}k`} />
          <Area name="Prior year" dataKey="prior" type="monotone" stroke={comparison} strokeDasharray="4 3" fill="none" isAnimationActive={false} />
          <Area name="MRR" dataKey="mrr" type="monotone" stroke={accent} strokeWidth={2} fill={accent} fillOpacity={0.16} isAnimationActive={false} />
        </AreaChart>
      </Plot>
    </ChartPanel>
  )
})

export const ActivityRingsDemo = React.memo(() => {
  const [weekly, setWeekly] = useState(false)
  const rings = [
    { name: 'Move', value: weekly ? 92 : 82, fill: accent },
    { name: 'Exercise', value: weekly ? 78 : 68, fill: secondary },
    { name: 'Stand', value: weekly ? 65 : 54, fill: comparison },
  ]
  return (
    <ChartPanel title="Activity goals" actions={<ChartSwitch label="This week" pressed={weekly} onClick={() => setWeekly(!weekly)} />}>
      <div className="flex min-h-0 flex-1 items-stretch gap-2">
        <Plot>
          <RadialBarChart data={rings} innerRadius="38%" outerRadius="94%" startAngle={90} endAngle={-270} barSize={9}>
            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} axisLine={false} />
            <RadialBar dataKey="value" cornerRadius={8} background={{ fill: grid }} isAnimationActive={false} />
            <Tooltip {...tooltip} cursor={false} formatter={(value, _name, item) => [`${value}%`, item.payload.name]} />
          </RadialBarChart>
        </Plot>
        <dl className="my-auto grid shrink-0 grid-cols-[auto_auto] items-center gap-x-3 gap-y-2 pr-1 text-[11px]">
          {rings.map(({ name, value, fill }) => (
            <React.Fragment key={name}>
              <dt className="flex items-center gap-1.5 text-[color:var(--chart-ink)]">
                <span aria-hidden="true" className="size-1.5 rounded-full" style={{ backgroundColor: fill }} />
                {name}
              </dt>
              <dd className="text-right font-semibold tabular-nums">{value}%</dd>
            </React.Fragment>
          ))}
        </dl>
      </div>
    </ChartPanel>
  )
})

export const AreaChartDemo = React.memo(() => {
  const [stacked, setStacked] = useState(true)
  return (
    <ChartPanel title="Daily token usage" actions={<ChartSwitch label="Stack totals" pressed={stacked} onClick={() => setStacked(!stacked)} />}>
      <Plot>
        <AreaChart data={daily} margin={chartMargin}>
          <CartesianGrid stroke={grid} vertical={false} />
          <XAxis dataKey="day" minTickGap={12} {...ticks} />
          <YAxis width={38} unit="M" {...ticks} />
          <Tooltip {...tooltip} formatter={(value) => `${value}M tokens`} />
          <Area name="Input" dataKey="input" type="monotone" stackId={stacked ? 'tokens' : undefined} stroke={accent} fill={accent} fillOpacity={0.2} isAnimationActive={false} />
          <Area name="Output" dataKey="output" type="monotone" stackId={stacked ? 'tokens' : undefined} stroke={secondary} fill={secondary} fillOpacity={0.28} isAnimationActive={false} />
        </AreaChart>
      </Plot>
    </ChartPanel>
  )
})

export const BarListDemo = React.memo(() => {
  const [conversion, setConversion] = useState(false)
  const data = conversion
    ? [{ name: 'Direct', value: 7.1 }, { name: 'Search', value: 5.2 }, { name: 'Referral', value: 3.8 }]
    : [{ name: 'Search', value: 15_200 }, { name: 'Direct', value: 11_420 }, { name: 'Referral', value: 6_840 }]
  return (
    <ChartPanel title={conversion ? 'Conversion by channel' : 'Sessions by channel'} actions={<ChartSwitch label="Conversion rate" pressed={conversion} onClick={() => setConversion(!conversion)} />}>
      <Plot>
        <BarChart data={data} layout="vertical" margin={chartMargin}>
          <CartesianGrid stroke={grid} horizontal={false} />
          <XAxis type="number" tickFormatter={(value: number) => conversion ? `${value}%` : compact.format(value)} {...ticks} />
          <YAxis type="category" dataKey="name" width={56} {...ticks} />
          <Tooltip {...tooltip} formatter={(value) => conversion ? [`${value}%`, 'Conversion'] : [Number(value).toLocaleString('en'), 'Sessions']} />
          <Bar dataKey="value" fill={accent} radius={[0, 5, 5, 0]} maxBarSize={18} isAnimationActive={false} />
        </BarChart>
      </Plot>
    </ChartPanel>
  )
})

export const ComboChartDemo = React.memo(() => (
  <ChartPanel title="Requests and p95 latency (ms)">
    <Plot>
      <ComposedChart data={daily} margin={chartMargin}>
        <CartesianGrid stroke={grid} vertical={false} />
        <XAxis dataKey="day" minTickGap={12} {...ticks} />
        <YAxis yAxisId="requests" width={33} tickFormatter={compact.format} {...ticks} />
        <YAxis yAxisId="latency" orientation="right" width={30} {...ticks} />
        <Tooltip {...tooltip} formatter={(value, name) => [name === 'p95 latency' ? `${value} ms` : Number(value).toLocaleString('en'), name]} />
        <Bar yAxisId="requests" dataKey="requests" name="Requests" fill={accent} fillOpacity={0.45} radius={[4, 4, 0, 0]} maxBarSize={24} isAnimationActive={false} />
        <Line yAxisId="latency" dataKey="p95" name="p95 latency" type="monotone" stroke={secondary} strokeWidth={2} dot={{ r: 2.5 }} isAnimationActive={false} />
      </ComposedChart>
    </Plot>
  </ChartPanel>
))

const contributions = [
  2, 5, 0, 8, 13, 4, 0, 6, 3, 15, 10, 0, 3, 9, 0, 7, 4, 7, 6, 2, 11,
  5, 15, 12, 18, 3, 0, 2, 3, 8, 11, 8, 17, 5, 0, 8, 14, 6, 11, 15, 6, 3,
]
const latencyHeat = [280, 296, 304, 342, 278, 300, 324, 390, 449, 352, 288, 379, 492, 555, 421, 264, 300, 358, 396, 323]

type HeatCell = { label: string; value: number; column: number; row: number }

function HeatTile({ cx, cy, columns, rows, fill }: {
  cx?: number
  cy?: number
  columns: number
  rows: number
  fill?: string
}) {
  const plot = usePlotArea()
  if (!plot || cx == null || cy == null) return null

  const width = plot.width / columns
  const height = plot.height / rows
  return (
    <rect
      x={cx - width / 2 + 2}
      y={cy - height / 2 + 2}
      width={Math.max(0, width - 4)}
      height={Math.max(0, height - 4)}
      rx={3}
      fill={fill}
      className="cursor-crosshair hover:stroke-[color:var(--chart-ink)]"
    />
  )
}

function HeatGrid({ columns, items, unit, maximum, tone }: {
  columns: number
  items: { label: string; value: number }[]
  unit: string
  maximum: number
  tone: string
}) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const rows = Math.ceil(items.length / columns)
  const data: HeatCell[] = items.map((item, i) => ({ ...item, column: i % columns, row: Math.floor(i / columns) }))
  const selected = data[selectedIndex]

  return (
    <>
      <Plot>
        <ScatterChart margin={{ top: 4, right: 4, bottom: 4, left: 4 }}>
          <XAxis dataKey="column" type="number" domain={[-0.5, columns - 0.5]} hide />
          <YAxis dataKey="row" type="number" domain={[-0.5, rows - 0.5]} reversed hide />
          <Tooltip
            {...tooltip}
            cursor={false}
            content={({ active, payload }) => {
              const cell = payload?.[0]?.payload as HeatCell | undefined
              return active && cell ? (
                <div className="rounded-md border border-[color:var(--chart-grid)] bg-[color:var(--chart-paper)] px-2.5 py-1.5 text-[11px] shadow-sm">
                  <p className="text-[color:var(--chart-ink)]">{cell.label}</p>
                  <strong className="font-semibold tabular-nums">{cell.value} {unit}</strong>
                </div>
              ) : null
            }}
          />
          <Scatter
            data={data}
            shape={<HeatTile columns={columns} rows={rows} />}
            onClick={(_point, index) => setSelectedIndex(index)}
            isAnimationActive={false}
          >
            {data.map(({ label, value }) => (
              <Cell key={label} fill={`color-mix(in srgb, ${tone} ${Math.round(value / maximum * 100)}%, ${grid})`} />
            ))}
          </Scatter>
        </ScatterChart>
      </Plot>
      <div className="flex items-center justify-between gap-2 px-1 text-[11px]">
        <select
          aria-label="Heatmap cell"
          value={selectedIndex}
          onChange={(event) => setSelectedIndex(Number(event.target.value))}
          className="min-w-0 cursor-pointer rounded border border-zinc-200 bg-white px-1.5 py-0.5 text-zinc-700 [html.dark_&]:scheme-dark in-[html.dark]:border-zinc-800 in-[html.dark]:bg-zinc-900 in-[html.dark]:text-zinc-300"
        >
          {data.map(({ label }, index) => <option key={label} value={index}>{label}</option>)}
        </select>
        <output className="shrink-0 font-medium tabular-nums">{selected.value} {unit}</output>
      </div>
    </>
  )
}

const daysOfMay = contributions.map((value, i) => ({
  label: i < 31 ? `May ${i + 1}` : `Jun ${i - 30}`, value,
}))
const regions = latencyHeat.map((value, i) => ({
  label: `${['US East', 'US West', 'EU West', 'AP South'][Math.floor(i / 5)]} · ${weekdays[i % 5]}`, value,
}))

export const ContributionsHeatmapDemo = React.memo(() => (
  <ChartPanel title="Contributions by day">
    <HeatGrid columns={7} items={daysOfMay} unit="contributions" maximum={18} tone={secondary} />
  </ChartPanel>
))

export const EarningsChartDemo = React.memo(() => {
  const [q2, setQ2] = useState(false)
  const data = ['Starter', 'Team', 'Business', 'Enterprise'].map((tier, i) => ({
    tier,
    current: (q2 ? [14, 29, 44, 63] : [12, 21, 35, 51])[i],
    prior: (q2 ? [10, 19, 31, 46] : [9, 15, 25, 38])[i],
  }))
  return (
    <ChartPanel title="Earnings by plan" actions={<ChartSwitch label="Q2" pressed={q2} onClick={() => setQ2(!q2)} />}>
      <Plot>
        <BarChart data={data} margin={chartMargin}>
          <CartesianGrid stroke={grid} vertical={false} />
          <XAxis dataKey="tier" interval={0} {...ticks} />
          <YAxis width={42} unit="k" tickFormatter={(value: number) => `$${value}`} {...ticks} />
          <Tooltip {...tooltip} formatter={(value) => `$${value}k`} />
          <Bar dataKey="prior" name="Prior year" fill={comparison} fillOpacity={0.55} radius={[4, 4, 0, 0]} maxBarSize={18} isAnimationActive={false} />
          <Bar dataKey="current" name="Earnings" fill={accent} radius={[4, 4, 0, 0]} maxBarSize={18} isAnimationActive={false} />
        </BarChart>
      </Plot>
    </ChartPanel>
  )
})

const signupStages = [
  { name: 'Visited', value: 12_400, fill: accent },
  { name: 'Signed up', value: 2_180, fill: accent },
  { name: 'Activated', value: 1_360, fill: secondary },
  { name: 'Subscribed', value: 420, fill: secondary },
]
const conversionStages = [
  { name: 'Trials', value: 100 },
  { name: 'Activated', value: 62 },
  { name: 'Paid', value: 24 },
]

export const FunnelChartDemo = React.memo(() => (
  <ChartPanel title="Visitor-to-paid funnel">
    <Plot>
      <FunnelChart margin={{ top: 6, right: 76, bottom: 4, left: 8 }}>
        <Tooltip {...tooltip} cursor={false} formatter={(value, name) => [Number(value).toLocaleString('en'), name]} />
        <Funnel dataKey="value" data={signupStages} stroke="var(--chart-paper)" strokeWidth={2} isAnimationActive={false}>
          <LabelList dataKey="name" position="right" fill={ink} fontSize={10} stroke="none" />
        </Funnel>
      </FunnelChart>
    </Plot>
  </ChartPanel>
))

export const HeatmapChartDemo = React.memo(() => {
  const [warm, setWarm] = useState(false)
  return (
    <ChartPanel title="p95 latency by region" actions={<ChartSwitch label="Warm scale" pressed={warm} onClick={() => setWarm(!warm)} />}>
      <HeatGrid columns={5} items={regions} unit="ms" maximum={560} tone={warm ? 'var(--color-rose-500)' : accent} />
    </ChartPanel>
  )
})

export const MostActiveDaysDemo = React.memo(() => (
  <ChartPanel title="API requests by weekday">
    <Plot>
      <BarChart data={daily} margin={chartMargin}>
        <CartesianGrid stroke={grid} vertical={false} />
        <XAxis dataKey="day" minTickGap={12} {...ticks} />
        <YAxis width={35} tickFormatter={compact.format} {...ticks} />
        <Tooltip {...tooltip} formatter={(value) => Number(value).toLocaleString('en')} />
        <Bar dataKey="requests" name="Requests" radius={[4, 4, 0, 0]} maxBarSize={28} isAnimationActive={false}>
          {daily.map(({ day }) => <Cell key={day} fill={day === 'Fri' ? secondary : accent} fillOpacity={day === 'Fri' ? 1 : 0.55} />)}
        </Bar>
      </BarChart>
    </Plot>
  </ChartPanel>
))

const evaluation = [
  { task: 'Reasoning', modelA: 92, modelB: 85 },
  { task: 'Code', modelA: 87, modelB: 94 },
  { task: 'Math', modelA: 90, modelB: 81 },
  { task: 'Retrieval', modelA: 96, modelB: 88 },
  { task: 'Safety', modelA: 97, modelB: 92 },
]

export const RadarChartDemo = React.memo(() => {
  const [compare, setCompare] = useState(false)
  return (
    <ChartPanel title="Model A accuracy" actions={<ChartSwitch label="Compare B" pressed={compare} onClick={() => setCompare(!compare)} />}>
      <Plot>
        <RadarChart data={evaluation} outerRadius="67%" margin={{ left: 26, right: 26 }}>
          <PolarGrid stroke={grid} />
          <PolarAngleAxis dataKey="task" tick={{ fill: ink, fontSize: 10 }} />
          <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
          <Tooltip {...tooltip} formatter={(value) => `${value}%`} />
          <Radar name="Model A" dataKey="modelA" stroke={accent} fill={accent} fillOpacity={0.2} isAnimationActive={false} />
          {compare && <Radar name="Model B" dataKey="modelB" stroke={secondary} fill={secondary} fillOpacity={0.14} isAnimationActive={false} />}
        </RadarChart>
      </Plot>
    </ChartPanel>
  )
})

export const RadialGaugeDemo = React.memo(() => {
  const [peak, setPeak] = useState(false)
  const usage = peak ? 92 : 78
  return (
    <ChartPanel title="GPU utilization" actions={<ChartSwitch label="Peak load" pressed={peak} onClick={() => setPeak(!peak)} />}>
      <div className="relative flex min-h-0 flex-1">
        <Plot>
          <RadialBarChart data={[{ name: 'Utilization', usage }]} cy="72%" innerRadius="70%" outerRadius="100%" startAngle={180} endAngle={0} barSize={13}>
            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} axisLine={false} />
            <RadialBar name="Utilization" dataKey="usage" fill={peak ? accent : secondary} background={{ fill: grid }} cornerRadius={8} isAnimationActive={false} />
            <Tooltip {...tooltip} cursor={false} formatter={(value) => `${value}%`} />
          </RadialBarChart>
        </Plot>
        <strong className="pointer-events-none absolute inset-x-0 top-[55%] text-center text-2xl tracking-tight tabular-nums">{usage}%</strong>
      </div>
    </ChartPanel>
  )
})

export const LineChartDemo = React.memo(() => {
  const [smooth, setSmooth] = useState(true)
  return (
    <ChartPanel title="Inference latency p95 (ms)" actions={<ChartSwitch label="Smooth line" pressed={smooth} onClick={() => setSmooth(!smooth)} />}>
      <Plot>
        <LineChart data={daily} margin={chartMargin}>
          <CartesianGrid stroke={grid} vertical={false} />
          <XAxis dataKey="day" minTickGap={12} {...ticks} />
          <YAxis width={32} domain={[200, 500]} {...ticks} />
          <Tooltip {...tooltip} formatter={(value) => `${value} ms`} />
          <Line name="p95 latency" dataKey="p95" type={smooth ? 'monotone' : 'linear'} stroke={secondary} strokeWidth={2.5} dot={{ r: 2.5 }} isAnimationActive={false} />
        </LineChart>
      </Plot>
    </ChartPanel>
  )
})

const routing = {
  nodes: [{ name: 'Requests' }, { name: 'Cache' }, { name: 'Inference' }],
  links: [
    { source: 0, target: 1, value: 38_400, stroke: secondary },
    { source: 0, target: 2, value: 21_600, stroke: accent },
  ],
}

export const SankeyChartDemo = React.memo(() => (
  <ChartPanel title="Request routing">
    <Plot>
      <Sankey
        data={routing}
        nodeWidth={9}
        nodePadding={18}
        margin={{ top: 10, right: 58, bottom: 8, left: 8 }}
        link={{ strokeOpacity: 0.48 }}
        node={{ fill: accent, radius: 3 }}
        label={{ position: 'right', fill: ink, fontSize: 10, stroke: 'none' }}
      >
        <Tooltip {...tooltip} cursor={false} formatter={(value) => `${Number(value).toLocaleString('en')} requests`} />
      </Sankey>
    </Plot>
  </ChartPanel>
))

const experiments = [
  { latency: 188, accuracy: 73, samples: 140 },
  { latency: 250, accuracy: 80, samples: 220 },
  { latency: 312, accuracy: 86, samples: 260 },
  { latency: 355, accuracy: 83, samples: 420 },
  { latency: 420, accuracy: 91, samples: 560 },
  { latency: 475, accuracy: 95, samples: 720 },
]

export const ScatterChartDemo = React.memo(() => {
  const [sized, setSized] = useState(true)
  return (
    <ChartPanel title="Accuracy vs. latency" actions={<ChartSwitch label="Size by samples" pressed={sized} onClick={() => setSized(!sized)} />}>
      <Plot>
        <ScatterChart margin={chartMargin}>
          <CartesianGrid stroke={grid} />
          <XAxis dataKey="latency" type="number" name="Latency" unit=" ms" domain={[100, 500]} tickCount={4} {...ticks} />
          <YAxis dataKey="accuracy" type="number" name="Accuracy" unit="%" width={37} domain={[65, 100]} {...ticks} />
          <ZAxis dataKey="samples" type="number" name="Samples" range={sized ? [36, 190] : [55, 55]} />
          <Tooltip {...tooltip} cursor={{ stroke: comparison, strokeDasharray: '3 3' }} />
          <Scatter data={experiments} fill={accent} fillOpacity={0.76} isAnimationActive={false} />
        </ScatterChart>
      </Plot>
    </ChartPanel>
  )
})

const sleep = [
  { name: 'Deep', value: 130, fill: accent },
  { name: 'REM', value: 105, fill: secondary },
  { name: 'Light', value: 245, fill: comparison },
]
const sleepDuration = (minutes: number) => `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, '0')}m`

export const SleepScoreCardDemo = React.memo(() => (
  <ChartPanel title="Sleep stages">
    <div className="flex min-h-0 flex-1 gap-2">
      <div className="relative flex min-w-0 flex-1">
        <Plot>
          <PieChart>
            <Pie data={sleep} dataKey="value" nameKey="name" innerRadius="62%" outerRadius="86%" paddingAngle={3} stroke="none" isAnimationActive={false} />
            <Tooltip {...tooltip} cursor={false} formatter={(value) => sleepDuration(Number(value))} />
          </PieChart>
        </Plot>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <strong className="text-xl tabular-nums">88</strong>
          <span className="text-[10px] text-[color:var(--chart-ink)]">Score</span>
        </div>
      </div>
      <dl className="my-auto grid shrink-0 grid-cols-[auto_auto] gap-x-3 gap-y-2 pr-1 text-[11px]">
        {sleep.map(({ name, value, fill }) => (
          <React.Fragment key={name}>
            <dt className="flex items-center gap-1.5 text-[color:var(--chart-ink)]">
              <span aria-hidden="true" className="size-1.5 rounded-full" style={{ backgroundColor: fill }} />
              {name}
            </dt>
            <dd className="text-right font-semibold tabular-nums">{sleepDuration(value)}</dd>
          </React.Fragment>
        ))}
      </dl>
    </div>
  </ChartPanel>
))

export const StageBarsDemo = React.memo(() => (
  <ChartPanel title="Trial conversion stages">
    <Plot>
      <BarChart data={conversionStages} layout="vertical" margin={chartMargin}>
        <CartesianGrid stroke={grid} horizontal={false} />
        <XAxis type="number" unit="%" domain={[0, 100]} {...ticks} />
        <YAxis type="category" dataKey="name" width={60} {...ticks} />
        <Tooltip {...tooltip} formatter={(value) => [`${value}%`, 'Share of trials']} />
        <Bar dataKey="value" fill={secondary} background={{ fill: grid, radius: 8 }} radius={8} maxBarSize={14} isAnimationActive={false} />
      </BarChart>
    </Plot>
  </ChartPanel>
))

export const StepsChartDemo = React.memo(() => (
  <ChartPanel title="Daily steps · 8k goal">
    <Plot>
      <BarChart data={daily} margin={chartMargin}>
        <CartesianGrid stroke={grid} vertical={false} />
        <XAxis dataKey="day" minTickGap={12} {...ticks} />
        <YAxis width={34} tickFormatter={compact.format} {...ticks} />
        <Tooltip {...tooltip} formatter={(value) => Number(value).toLocaleString('en')} />
        <Bar dataKey="steps" name="Steps" radius={[4, 4, 0, 0]} maxBarSize={26} isAnimationActive={false}>
          {daily.map(({ day, steps }) => <Cell key={day} fill={steps >= 8000 ? secondary : comparison} />)}
        </Bar>
        <ReferenceLine y={8000} stroke={ink} strokeDasharray="4 3" />
      </BarChart>
    </Plot>
  </ChartPanel>
))
