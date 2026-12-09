import React, { useState, useEffect, useRef } from 'react'
import { COMMUNITY_DEMO_MAP } from './CommunityDemoRegistry'
import { BIGTECH_AUTHENTIC_DEMO_MAP } from './BigTechAuthenticRegistry'
import { EFFECTS } from '../data/effects'
import { demoPack, type DemoEntry } from './demoPack'

const visual = demoPack(() => import('./VisualStyleDemos'))
const lighting = demoPack(() => import('./LightingTextureDemos'))
const anim = demoPack(() => import('./AnimationDemos'))
const mouse = demoPack(() => import('./MouseInteractionDemos'))
const scroll = demoPack(() => import('./ScrollEffectDemos'))
const text = demoPack(() => import('./TextEffectDemos'))
const layout = demoPack(() => import('./LayoutDemos'))
const interact = demoPack(() => import('./InteractionPatternDemos'))
const tactile = demoPack(() => import('./TactileAndMotionDemos'))
const stateArch = demoPack(() => import('./StateAndArchDemos'))
const hci = demoPack(() => import('./HciAndPerceptionDemos'))
const ergo = demoPack(() => import('./ErgonomicsCraftAiDemos'))
const boardBlocks = demoPack(() => import('./BoardUiBlocksDemos'))
const boardCharts = demoPack(() => import('./BoardUiChartsDemos'))
const boardTemplates = demoPack(() => import('./BoardUiTemplatesDemos'))
const board = demoPack(() => import('./BoardUiRealBridge'))

const DEMO_MAP: Record<number, DemoEntry> = {
  1: visual(m => m.BentoGridDemo),
  2: visual(m => m.GlassmorphismDemo),
  3: visual(m => m.NeumorphismDemo),
  4: visual(m => m.ClaymorphismDemo),
  5: visual(m => m.NeobrutalismDemo),
  6: visual(m => m.MeshGradientDemo),
  7: visual(m => m.AuroraGradientDemo),
  8: visual(m => m.FilmGrainDemo),
  9: visual(m => m.HalftoneDemo),
  10: visual(m => m.DuotoneDemo),

  11: lighting(m => m.GlowEffectDemo),
  12: lighting(m => m.InnerShadowDemo),
  13: lighting(m => m.LayeredShadowsDemo),
  14: lighting(m => m.AmbientShadowDemo),
  15: lighting(m => m.BackdropBlurDemo),
  16: lighting(m => m.SpotlightEffectDemo),
  17: lighting(m => m.GradientBorderDemo),
  18: lighting(m => m.SpecularHighlightDemo),
  19: lighting(m => m.ChromaticAberrationDemo),
  20: lighting(m => m.LiquidGlassDemo),

  21: anim(m => m.StaggeredAnimationDemo),
  22: anim(m => m.SpringAnimationDemo),
  23: anim(m => m.EasingDemo),
  24: anim(m => m.FadeInDemo),
  25: anim(m => m.SlideInDemo),
  26: anim(m => m.ScaleAnimationDemo),
  27: anim(m => m.MorphingDemo),
  28: anim(m => m.SharedElementDemo),
  29: anim(m => m.FlipAnimationDemo),
  30: anim(m => m.OvershootDemo),
  31: anim(m => m.HitstopDemo),
  32: anim(m => m.ImpactFrameDemo),

  33: mouse(m => m.MagneticButtonDemo),
  34: mouse(m => m.Tilt3DDemo),
  35: mouse(m => m.HoverRevealDemo),
  36: mouse(m => m.HoverLiftDemo),
  37: mouse(m => m.CursorTrailDemo),
  38: mouse(m => m.CustomCursorDemo),
  39: mouse(m => m.ImageMagnifierDemo),
  40: mouse(m => m.RippleEffectDemo),
  41: mouse(m => m.ParticleTrailDemo),
  42: mouse(m => m.CursorGradientDemo),

  43: scroll(m => m.ParallaxScrollingDemo),
  44: scroll(m => m.ScrollRevealDemo),
  45: scroll(m => m.ScrollSnapDemo),
  46: scroll(m => m.ScrollDrivenDemo),
  47: scroll(m => m.StickyScrollDemo),
  48: scroll(m => m.HorizontalScrollDemo),
  49: scroll(m => m.ScrollProgressDemo),
  50: scroll(m => m.ScrollScrubbingDemo),
  51: scroll(m => m.ScrollytellingDemo),
  52: scroll(m => m.InfiniteScrollDemo),

  53: text(m => m.KineticTypographyDemo),
  54: text(m => m.TypewriterDemo),
  55: text(m => m.TextScrambleDemo),
  56: text(m => m.GradientTextDemo),
  57: text(m => m.TextRevealDemo),
  58: text(m => m.TextMarqueeDemo),
  59: text(m => m.CountUpDemo),
  60: text(m => m.VariableFontDemo),
  61: text(m => m.TextStrokeDemo),
  62: text(m => m.GlitchEffectDemo),

  63: layout(m => m.MasonryLayoutDemo),
  64: layout(m => m.SplitScreenDemo),
  65: layout(m => m.AsymmetricLayoutDemo),
  66: layout(m => m.HeroSectionDemo),
  67: layout(m => m.StickyNavigationDemo),
  68: layout(m => m.ResponsiveGridDemo),
  69: layout(m => m.FabDemo),
  70: layout(m => m.BottomSheetDemo),
  71: layout(m => m.DrawerDemo),
  72: layout(m => m.LightboxDemo),

  73: interact(m => m.CommandPaletteDemo),
  74: interact(m => m.DragAndDropDemo),
  75: interact(m => m.AutocompleteDemo),
  76: interact(m => m.DebounceDemo),
  77: interact(m => m.InlineEditingDemo),
  78: interact(m => m.ProgressiveDisclosureDemo),
  79: interact(m => m.UndoPatternDemo),
  80: interact(m => m.LongPressDemo),
  81: interact(m => m.SwipeActionsDemo),
  82: interact(m => m.RubberBandingDemo),
  83: interact(m => m.CoyoteTimeDemo),
  84: interact(m => m.OptimisticUIDemo),
  85: interact(m => m.PerceivedLatencyDemo),

  86: tactile(m => m.TouchSlopDemo),
  87: tactile(m => m.HysteresisDemo),
  88: tactile(m => m.InputBufferingDemo),
  89: tactile(m => m.GestureDisambiguationDemo),
  90: tactile(m => m.PointerCaptureDemo),
  91: tactile(m => m.PointerCancellationDemo),
  92: tactile(m => m.HapticFeedbackDemo),
  93: tactile(m => m.MomentumScrollingDemo),
  94: tactile(m => m.HoverIntentDemo),
  95: tactile(m => m.FramePacingDemo),
  96: tactile(m => m.InterruptibleAnimationDemo),
  97: tactile(m => m.VelocityContinuityDemo),
  98: tactile(m => m.ObjectConstancyDemo),
  99: tactile(m => m.SpatialContinuityDemo),
  100: tactile(m => m.ProgressiveRenderingDemo),

  101: stateArch(m => m.ScrollAnchoringDemo),
  102: stateArch(m => m.ScrollRestorationDemo),
  103: stateArch(m => m.StatePersistenceDemo),
  104: stateArch(m => m.StateRestorationDemo),
  105: stateArch(m => m.FocusManagementDemo),
  106: stateArch(m => m.ResumptionLagDemo),
  107: stateArch(m => m.GracefulDegradationDemo),
  108: stateArch(m => m.ProgressiveEnhancementDemo),
  109: stateArch(m => m.LocalFirstDemo),
  110: stateArch(m => m.OfflineFirstDemo),
  111: stateArch(m => m.IdempotencyDemo),
  112: stateArch(m => m.RaceConditionDemo),
  113: stateArch(m => m.EventualConsistencyDemo),
  114: stateArch(m => m.FiniteStateMachineDemo),

  115: hci(m => m.DirectManipulationDemo),
  116: hci(m => m.NaturalMappingDemo),
  117: hci(m => m.AffordanceDemo),
  118: hci(m => m.GulfOfExecutionDemo),
  119: hci(m => m.GulfOfEvaluationDemo),
  120: hci(m => m.ModeErrorDemo),
  121: hci(m => m.CognitiveOffloadingDemo),
  122: hci(m => m.ViscosityDemo),
  123: hci(m => m.PrematureCommitmentDemo),
  124: hci(m => m.InformationScentDemo),
  125: hci(m => m.InformationForagingDemo),
  126: hci(m => m.FacetedNavigationDemo),
  127: hci(m => m.SemanticDistanceDemo),
  128: hci(m => m.ChangeBlindnessDemo),
  129: hci(m => m.InattentionalBlindnessDemo),
  130: hci(m => m.AttentionalCaptureDemo),
  131: hci(m => m.PopOutEffectDemo),
  132: hci(m => m.FigureGroundDemo),
  133: hci(m => m.VisualWeightDemo),
  134: hci(m => m.VisualRhythmDemo),
  135: hci(m => m.PerceptualUniformityDemo),

  136: ergo(m => m.FittsLawDemo),
  137: ergo(m => m.SteeringLawDemo),
  138: ergo(m => m.OpticalAlignmentDemo),
  139: ergo(m => m.OpticalCenteringDemo),
  140: ergo(m => m.OpticalSizingDemo),
  141: ergo(m => m.GlyphOvershootDemo),
  142: ergo(m => m.BaselineAlignmentDemo),
  143: ergo(m => m.TabularNumeralsDemo),
  144: ergo(m => m.KerningDemo),
  145: ergo(m => m.DynamicTypeDemo),
  146: ergo(m => m.SituationalDisabilityDemo),
  147: ergo(m => m.MixedInitiativeDemo),
  148: ergo(m => m.AdjustableAutonomyDemo),
  149: ergo(m => m.TrustCalibrationDemo),

  150: board(m => m.createBoardUiDemo('/components/color')),
  151: board(m => m.createBoardUiDemo('/components/typography')),
  152: board(m => m.createBoardUiDemo('/components/accordion')),
  153: board(m => m.createBoardUiDemo('/components/announcement')),
  154: board(m => m.createBoardUiDemo('/components/avatar')),
  155: board(m => m.createBoardUiDemo('/components/breadcrumb')),
  156: board(m => m.createBoardUiDemo('/components/button')),
  157: board(m => m.createBoardUiDemo('/components/button-group')),
  158: board(m => m.createBoardUiDemo('/components/carousel')),
  159: board(m => m.createBoardUiDemo('/components/checkbox')),
  160: board(m => m.createBoardUiDemo('/components/chip')),
  161: board(m => m.createBoardUiDemo('/components/close-button')),
  162: board(m => m.createBoardUiDemo('/components/token-input')),
  163: board(m => m.createBoardUiDemo('/components/context-menu')),
  164: board(m => m.createBoardUiDemo('/components/color-picker')),
  165: board(m => m.createBoardUiDemo('/components/combobox')),
  166: board(m => m.createBoardUiDemo('/components/date-calendar')),
  167: board(m => m.createBoardUiDemo('/components/date-picker')),
  168: board(m => m.createBoardUiDemo('/components/divider')),
  169: board(m => m.createBoardUiDemo('/components/dropdown')),
  170: board(m => m.createBoardUiDemo('/components/file-upload')),
  171: board(m => m.createBoardUiDemo('/components/icon-button')),
  172: board(m => m.createBoardUiDemo('/components/input')),
  173: board(m => m.createBoardUiDemo('/components/input-otp')),
  174: board(m => m.createBoardUiDemo('/components/link-button')),

  175: board(m => m.createBoardUiDemo('/components/meter')),
  176: board(m => m.createBoardUiDemo('/components/modal')),
  177: board(m => m.createBoardUiDemo('/components/notification')),
  178: board(m => m.createBoardUiDemo('/components/number-field')),
  179: board(m => m.createBoardUiDemo('/components/pagination')),
  180: board(m => m.createBoardUiDemo('/components/popover')),
  181: board(m => m.createBoardUiDemo('/components/progress')),
  182: board(m => m.createBoardUiDemo('/components/radio')),
  183: board(m => m.createBoardUiDemo('/components/segmented-control')),
  184: board(m => m.createBoardUiDemo('/components/search-field')),
  185: board(m => m.createBoardUiDemo('/components/select')),
  186: board(m => m.createBoardUiDemo('/components/skeleton')),
  187: board(m => m.createBoardUiDemo('/components/slider')),
  188: board(m => m.createBoardUiDemo('/components/social-button')),
  189: board(m => m.createBoardUiDemo('/components/spinner')),
  190: board(m => m.createBoardUiDemo('/components/switch')),
  191: board(m => m.createBoardUiDemo('/components/table')),
  192: board(m => m.createBoardUiDemo('/components/tabs')),
  193: board(m => m.createBoardUiDemo('/components/tag-group')),
  194: board(m => m.createBoardUiDemo('/components/textarea')),
  195: board(m => m.createBoardUiDemo('/components/time-field')),
  196: board(m => m.createBoardUiDemo('/components/toast')),
  197: board(m => m.createBoardUiDemo('/components/tree-view')),
  198: board(m => m.createBoardUiDemo('/components/tooltip')),

  199: board(m => m.createBoardUiDemo('/components/agent-thinking')),
  200: board(m => m.RealComposerLoaderDemo),
  201: boardBlocks(m => m.ComposerPanelDemo),
  202: boardBlocks(m => m.ComposerAttachmentsDemo),
  203: boardBlocks(m => m.WebSearchTrailDemo),
  204: boardBlocks(m => m.AgentTaskListDemo),
  205: boardBlocks(m => m.AgentLimitsDemo),
  206: boardBlocks(m => m.QuestionnaireDemo),
  207: boardBlocks(m => m.AgentCreatorDemo),
  208: boardBlocks(m => m.AgentProgressDemo),
  209: board(m => m.createBoardUiDemo('/components/auth-card')),
  210: boardBlocks(m => m.CalendarBoardDemo),
  211: board(m => m.createBoardUiDemo('/components/data-grid')),
  212: board(m => m.createBoardUiDemo('/components/data-table')),
  213: board(m => m.createBoardUiDemo('/components/notification-center')),
  214: board(m => m.createBoardUiDemo('/components/settings-modal')),
  215: board(m => m.createBoardUiDemo('/components/sidebar')),
  216: board(m => m.createBoardUiDemo('/components/stat-cards')),

  217: board(m => m.createBoardUiDemo('/components/revenue-chart-card')),
  218: boardCharts(m => m.ActivityRingsDemo),
  219: boardCharts(m => m.AreaChartDemo),
  220: boardCharts(m => m.BarListDemo),
  221: boardCharts(m => m.ComboChartDemo),
  222: boardCharts(m => m.ContributionsHeatmapDemo),
  223: boardCharts(m => m.EarningsChartDemo),
  224: boardCharts(m => m.FunnelChartDemo),
  225: boardCharts(m => m.HeatmapChartDemo),
  226: boardCharts(m => m.MostActiveDaysDemo),
  227: boardCharts(m => m.RadarChartDemo),
  228: boardCharts(m => m.RadialGaugeDemo),
  229: boardCharts(m => m.LineChartDemo),
  230: boardCharts(m => m.SankeyChartDemo),
  231: boardCharts(m => m.ScatterChartDemo),
  232: boardCharts(m => m.SleepScoreCardDemo),
  233: boardCharts(m => m.StageBarsDemo),
  234: boardCharts(m => m.StepsChartDemo),

  235: board(m => m.createBoardUiDemo('/components/chat-starter')),
  236: boardTemplates(m => m.MultiAgentChatDemo),
  237: boardTemplates(m => m.AiChatStudioDemo),
  238: boardTemplates(m => m.AiImageGenDemo),
  239: boardTemplates(m => m.AiProfileDemo),
  240: boardTemplates(m => m.FinanceDashboardDemo),
  241: boardTemplates(m => m.HomeDashboardDemo),
  242: boardTemplates(m => m.MarketingDashboardDemo),
  243: boardTemplates(m => m.MedicalProfileDemo),
  244: boardTemplates(m => m.ProjectBoardDemo),
}

const SLUG_DEMO_MAP: Record<string, DemoEntry> = {
  ...COMMUNITY_DEMO_MAP,
  ...BIGTECH_AUTHENTIC_DEMO_MAP,
}

for (const item of EFFECTS) {
  if (!DEMO_MAP[item.id] && SLUG_DEMO_MAP[item.slug]) {
    DEMO_MAP[item.id] = SLUG_DEMO_MAP[item.slug]
  }
}

export function getDemoEntry(effectId: number): DemoEntry | undefined {
  return DEMO_MAP[effectId]
}

function MountedDemo({ entry, placeholder }: { entry: DemoEntry; placeholder: React.ReactElement }) {
  const [Component, setComponent] = useState(() => entry.current)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (Component || failed) return
    let active = true
    entry.load().then(
      loaded => { if (active) setComponent(() => loaded) },
      () => { if (active) setFailed(true) },
    )
    return () => { active = false }
  }, [entry, Component, failed])

  if (Component) return <Component />
  if (failed) {
    return (
      <div className="flex min-h-[120px] w-full items-center justify-center gap-3 text-xs">
        <span role="status">演示加载失败</span>
        <button type="button" className="rounded px-2 py-1 underline" onClick={() => setFailed(false)}>重试</button>
      </div>
    )
  }
  return placeholder
}

export const EffectDemoStage: React.FC<{ effectId: number; dynamicHeight?: boolean }> = React.memo(({ effectId, dynamicHeight = false }) => {
  const ref = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    if (mounted) return
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setMounted(true)
      return
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMounted(true)
          obs.disconnect()
        }
      },
      { rootMargin: '500px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [mounted])

  const entry = getDemoEntry(effectId)
  if (!entry) {
    return (
      <div className="h-full w-full flex items-center justify-center text-xs text-zinc-500">
        Demo #{effectId} not found
      </div>
    )
  }
  const placeholder = (
    <div
      aria-busy="true"
      className={dynamicHeight
        ? 'min-h-[120px] w-full bg-zinc-100/60 dark:bg-zinc-900/40'
        : 'h-full w-full bg-zinc-100/70 dark:bg-zinc-950'}
    />
  )
  return (
    <div ref={ref} className={dynamicHeight ? 'w-full' : 'h-full w-full'}>
      {mounted ? <MountedDemo key={effectId} entry={entry} placeholder={placeholder} /> : placeholder}
    </div>
  )
})
