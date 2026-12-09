import React, { useState, useEffect, useRef } from 'react'
import * as Visual from './VisualStyleDemos'
import * as Lighting from './LightingTextureDemos'
import * as Anim from './AnimationDemos'
import * as Mouse from './MouseInteractionDemos'
import * as Scroll from './ScrollEffectDemos'
import * as Text from './TextEffectDemos'
import * as Layout from './LayoutDemos'
import * as Interact from './InteractionPatternDemos'
import * as Tactile from './TactileAndMotionDemos'
import * as StateArch from './StateAndArchDemos'
import * as Hci from './HciAndPerceptionDemos'
import * as Ergo from './ErgonomicsCraftAiDemos'
import * as BBase1 from './BoardUiBase1Demos'
import * as BBase2 from './BoardUiBase2Demos'
import * as BBlocks from './BoardUiBlocksDemos'
import * as BCharts from './BoardUiChartsDemos'
import * as BTemplates from './BoardUiTemplatesDemos'
import { createBoardUiDemo, RealComposerLoaderDemo } from './BoardUiRealBridge'
import { COMMUNITY_DEMO_MAP } from './CommunityDemoRegistry'
import { BIGTECH_AUTHENTIC_DEMO_MAP } from './BigTechAuthenticRegistry'
import { EFFECTS } from '../data/effects'

const DEMO_MAP: Record<number, React.ComponentType> = {
  1: Visual.BentoGridDemo,
  2: Visual.GlassmorphismDemo,
  3: Visual.NeumorphismDemo,
  4: Visual.ClaymorphismDemo,
  5: Visual.NeobrutalismDemo,
  6: Visual.MeshGradientDemo,
  7: Visual.AuroraGradientDemo,
  8: Visual.FilmGrainDemo,
  9: Visual.HalftoneDemo,
  10: Visual.DuotoneDemo,

  11: Lighting.GlowEffectDemo,
  12: Lighting.InnerShadowDemo,
  13: Lighting.LayeredShadowsDemo,
  14: Lighting.AmbientShadowDemo,
  15: Lighting.BackdropBlurDemo,
  16: Lighting.SpotlightEffectDemo,
  17: Lighting.GradientBorderDemo,
  18: Lighting.SpecularHighlightDemo,
  19: Lighting.ChromaticAberrationDemo,
  20: Lighting.LiquidGlassDemo,

  21: Anim.StaggeredAnimationDemo,
  22: Anim.SpringAnimationDemo,
  23: Anim.EasingDemo,
  24: Anim.FadeInDemo,
  25: Anim.SlideInDemo,
  26: Anim.ScaleAnimationDemo,
  27: Anim.MorphingDemo,
  28: Anim.SharedElementDemo,
  29: Anim.FlipAnimationDemo,
  30: Anim.OvershootDemo,
  31: Anim.HitstopDemo,
  32: Anim.ImpactFrameDemo,

  33: Mouse.MagneticButtonDemo,
  34: Mouse.Tilt3DDemo,
  35: Mouse.HoverRevealDemo,
  36: Mouse.HoverLiftDemo,
  37: Mouse.CursorTrailDemo,
  38: Mouse.CustomCursorDemo,
  39: Mouse.ImageMagnifierDemo,
  40: Mouse.RippleEffectDemo,
  41: Mouse.ParticleTrailDemo,
  42: Mouse.CursorGradientDemo,

  43: Scroll.ParallaxScrollingDemo,
  44: Scroll.ScrollRevealDemo,
  45: Scroll.ScrollSnapDemo,
  46: Scroll.ScrollDrivenDemo,
  47: Scroll.StickyScrollDemo,
  48: Scroll.HorizontalScrollDemo,
  49: Scroll.ScrollProgressDemo,
  50: Scroll.ScrollScrubbingDemo,
  51: Scroll.ScrollytellingDemo,
  52: Scroll.InfiniteScrollDemo,

  53: Text.KineticTypographyDemo,
  54: Text.TypewriterDemo,
  55: Text.TextScrambleDemo,
  56: Text.GradientTextDemo,
  57: Text.TextRevealDemo,
  58: Text.TextMarqueeDemo,
  59: Text.CountUpDemo,
  60: Text.VariableFontDemo,
  61: Text.TextStrokeDemo,
  62: Text.GlitchEffectDemo,

  63: Layout.MasonryLayoutDemo,
  64: Layout.SplitScreenDemo,
  65: Layout.AsymmetricLayoutDemo,
  66: Layout.HeroSectionDemo,
  67: Layout.StickyNavigationDemo,
  68: Layout.ResponsiveGridDemo,
  69: Layout.FabDemo,
  70: Layout.BottomSheetDemo,
  71: Layout.DrawerDemo,
  72: Layout.LightboxDemo,

  73: Interact.CommandPaletteDemo,
  74: Interact.DragAndDropDemo,
  75: Interact.AutocompleteDemo,
  76: Interact.DebounceDemo,
  77: Interact.InlineEditingDemo,
  78: Interact.ProgressiveDisclosureDemo,
  79: Interact.UndoPatternDemo,
  80: Interact.LongPressDemo,
  81: Interact.SwipeActionsDemo,
  82: Interact.RubberBandingDemo,
  83: Interact.CoyoteTimeDemo,
  84: Interact.OptimisticUIDemo,
  85: Interact.PerceivedLatencyDemo,

  86: Tactile.TouchSlopDemo,
  87: Tactile.HysteresisDemo,
  88: Tactile.InputBufferingDemo,
  89: Tactile.GestureDisambiguationDemo,
  90: Tactile.PointerCaptureDemo,
  91: Tactile.PointerCancellationDemo,
  92: Tactile.HapticFeedbackDemo,
  93: Tactile.MomentumScrollingDemo,
  94: Tactile.HoverIntentDemo,
  95: Tactile.FramePacingDemo,
  96: Tactile.InterruptibleAnimationDemo,
  97: Tactile.VelocityContinuityDemo,
  98: Tactile.ObjectConstancyDemo,
  99: Tactile.SpatialContinuityDemo,
  100: Tactile.ProgressiveRenderingDemo,

  101: StateArch.ScrollAnchoringDemo,
  102: StateArch.ScrollRestorationDemo,
  103: StateArch.StatePersistenceDemo,
  104: StateArch.StateRestorationDemo,
  105: StateArch.FocusManagementDemo,
  106: StateArch.ResumptionLagDemo,
  107: StateArch.GracefulDegradationDemo,
  108: StateArch.ProgressiveEnhancementDemo,
  109: StateArch.LocalFirstDemo,
  110: StateArch.OfflineFirstDemo,
  111: StateArch.IdempotencyDemo,
  112: StateArch.RaceConditionDemo,
  113: StateArch.EventualConsistencyDemo,
  114: StateArch.FiniteStateMachineDemo,

  115: Hci.DirectManipulationDemo,
  116: Hci.NaturalMappingDemo,
  117: Hci.AffordanceDemo,
  118: Hci.GulfOfExecutionDemo,
  119: Hci.GulfOfEvaluationDemo,
  120: Hci.ModeErrorDemo,
  121: Hci.CognitiveOffloadingDemo,
  122: Hci.ViscosityDemo,
  123: Hci.PrematureCommitmentDemo,
  124: Hci.InformationScentDemo,
  125: Hci.InformationForagingDemo,
  126: Hci.FacetedNavigationDemo,
  127: Hci.SemanticDistanceDemo,
  128: Hci.ChangeBlindnessDemo,
  129: Hci.InattentionalBlindnessDemo,
  130: Hci.AttentionalCaptureDemo,
  131: Hci.PopOutEffectDemo,
  132: Hci.FigureGroundDemo,
  133: Hci.VisualWeightDemo,
  134: Hci.VisualRhythmDemo,
  135: Hci.PerceptualUniformityDemo,

  136: Ergo.FittsLawDemo,
  137: Ergo.SteeringLawDemo,
  138: Ergo.OpticalAlignmentDemo,
  139: Ergo.OpticalCenteringDemo,
  140: Ergo.OpticalSizingDemo,
  141: Ergo.GlyphOvershootDemo,
  142: Ergo.BaselineAlignmentDemo,
  143: Ergo.TabularNumeralsDemo,
  144: Ergo.KerningDemo,
  145: Ergo.DynamicTypeDemo,
  146: Ergo.SituationalDisabilityDemo,
  147: Ergo.MixedInitiativeDemo,
  148: Ergo.AdjustableAutonomyDemo,
  149: Ergo.TrustCalibrationDemo,

  150: createBoardUiDemo('/components/color'),
  151: createBoardUiDemo('/components/typography'),
  152: createBoardUiDemo('/components/accordion'),
  153: createBoardUiDemo('/components/announcement'),
  154: createBoardUiDemo('/components/avatar'),
  155: createBoardUiDemo('/components/breadcrumb'),
  156: createBoardUiDemo('/components/button'),
  157: createBoardUiDemo('/components/button-group'),
  158: createBoardUiDemo('/components/carousel'),
  159: createBoardUiDemo('/components/checkbox'),
  160: createBoardUiDemo('/components/chip'),
  161: createBoardUiDemo('/components/close-button'),
  162: createBoardUiDemo('/components/token-input'),
  163: createBoardUiDemo('/components/context-menu'),
  164: createBoardUiDemo('/components/color-picker'),
  165: createBoardUiDemo('/components/combobox'),
  166: createBoardUiDemo('/components/date-calendar'),
  167: createBoardUiDemo('/components/date-picker'),
  168: createBoardUiDemo('/components/divider'),
  169: createBoardUiDemo('/components/dropdown'),
  170: createBoardUiDemo('/components/file-upload'),
  171: createBoardUiDemo('/components/icon-button'),
  172: createBoardUiDemo('/components/input'),
  173: createBoardUiDemo('/components/input-otp'),
  174: createBoardUiDemo('/components/link-button'),

  175: createBoardUiDemo('/components/meter'),
  176: createBoardUiDemo('/components/modal'),
  177: createBoardUiDemo('/components/notification'),
  178: createBoardUiDemo('/components/number-field'),
  179: createBoardUiDemo('/components/pagination'),
  180: createBoardUiDemo('/components/popover'),
  181: createBoardUiDemo('/components/progress'),
  182: createBoardUiDemo('/components/radio'),
  183: createBoardUiDemo('/components/segmented-control'),
  184: createBoardUiDemo('/components/search-field'),
  185: createBoardUiDemo('/components/select'),
  186: createBoardUiDemo('/components/skeleton'),
  187: createBoardUiDemo('/components/slider'),
  188: createBoardUiDemo('/components/social-button'),
  189: createBoardUiDemo('/components/spinner'),
  190: createBoardUiDemo('/components/switch'),
  191: createBoardUiDemo('/components/table'),
  192: createBoardUiDemo('/components/tabs'),
  193: createBoardUiDemo('/components/tag-group'),
  194: createBoardUiDemo('/components/textarea'),
  195: createBoardUiDemo('/components/time-field'),
  196: createBoardUiDemo('/components/toast'),
  197: createBoardUiDemo('/components/tree-view'),
  198: createBoardUiDemo('/components/tooltip'),

  199: createBoardUiDemo('/components/agent-thinking'),
  200: RealComposerLoaderDemo,
  201: BBlocks.ComposerPanelDemo,
  202: BBlocks.ComposerAttachmentsDemo,
  203: BBlocks.WebSearchTrailDemo,
  204: BBlocks.AgentTaskListDemo,
  205: BBlocks.AgentLimitsDemo,
  206: BBlocks.QuestionnaireDemo,
  207: BBlocks.AgentCreatorDemo,
  208: BBlocks.AgentProgressDemo,
  209: createBoardUiDemo('/components/auth-card'),
  210: BBlocks.CalendarBoardDemo,
  211: createBoardUiDemo('/components/data-grid'),
  212: createBoardUiDemo('/components/data-table'),
  213: createBoardUiDemo('/components/notification-center'),
  214: createBoardUiDemo('/components/settings-modal'),
  215: createBoardUiDemo('/components/sidebar'),
  216: createBoardUiDemo('/components/stat-cards'),

  217: createBoardUiDemo('/components/revenue-chart-card'),
  218: BCharts.ActivityRingsDemo,
  219: BCharts.AreaChartDemo,
  220: BCharts.BarListDemo,
  221: BCharts.ComboChartDemo,
  222: BCharts.ContributionsHeatmapDemo,
  223: BCharts.EarningsChartDemo,
  224: BCharts.FunnelChartDemo,
  225: BCharts.HeatmapChartDemo,
  226: BCharts.MostActiveDaysDemo,
  227: BCharts.RadarChartDemo,
  228: BCharts.RadialGaugeDemo,
  229: BCharts.LineChartDemo,
  230: BCharts.SankeyChartDemo,
  231: BCharts.ScatterChartDemo,
  232: BCharts.SleepScoreCardDemo,
  233: BCharts.StageBarsDemo,
  234: BCharts.StepsChartDemo,

  235: createBoardUiDemo('/components/chat-starter'),
  236: BTemplates.MultiAgentChatDemo,
  237: BTemplates.AiChatStudioDemo,
  238: BTemplates.AiImageGenDemo,
  239: BTemplates.AiProfileDemo,
  240: BTemplates.FinanceDashboardDemo,
  241: BTemplates.HomeDashboardDemo,
  242: BTemplates.MarketingDashboardDemo,
  243: BTemplates.MedicalProfileDemo,
  244: BTemplates.ProjectBoardDemo,
}

const SLUG_DEMO_MAP: Record<string, React.ComponentType> = {
  ...COMMUNITY_DEMO_MAP,
  ...BIGTECH_AUTHENTIC_DEMO_MAP,
}

for (const item of EFFECTS) {
  if (!DEMO_MAP[item.id] && SLUG_DEMO_MAP[item.slug]) {
    DEMO_MAP[item.id] = SLUG_DEMO_MAP[item.slug]
  }
}

export const EffectDemoStage: React.FC<{ effectId: number; dynamicHeight?: boolean }> = React.memo(({ effectId, dynamicHeight = false }) => {
  const ref = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(effectId <= 18)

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

  const Component = DEMO_MAP[effectId]
  if (!Component) {
    return (
      <div className="h-full w-full flex items-center justify-center text-xs text-zinc-500">
        Demo #{effectId} not found
      </div>
    )
  }
  return (
    <div ref={ref} className={dynamicHeight ? 'w-full' : 'h-full w-full'}>
      {mounted ? (
        <Component />
      ) : (
        <div
          className={
            dynamicHeight
              ? 'min-h-[120px] w-full bg-zinc-100/60 dark:bg-zinc-900/40'
              : 'h-full w-full bg-zinc-100/70 dark:bg-zinc-950'
          }
        />
      )}
    </div>
  )
})
