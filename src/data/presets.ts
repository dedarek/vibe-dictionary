export interface DesignPreset {
  id: string
  name: string
  subtitle: string
  badge: string
  accent: string
  favorites: string[]
  deleted: string[]
}

export const DESIGN_PRESETS: DesignPreset[] = [
  {
    id: 'apple-minimal',
    name: 'Apple Minimalist Studio',
    subtitle: 'Bento layouts, optical alignment, and spring motion',
    badge: 'Apple',
    accent: '#2563eb',
    favorites: [
      'bento-grid', 'ambient-shadow', 'spring-animation', 'shared-element-transition',
      'interruptible-animation', 'spatial-continuity', 'optical-alignment', 'dynamic-type',
    ],
    deleted: ['neobrutalism', 'claymorphism', 'cursor-trail', 'glitch-effect', 'impact-frame'],
  },
  {
    id: 'openai-workbench',
    name: 'OpenAI Chat & Agent Workbench',
    subtitle: 'Chat, composers, and visible agent progress',
    badge: 'OpenAI',
    accent: '#059669',
    favorites: [
      'chat-starter', 'composer-panel', 'composer-attachments', 'web-search-trail',
      'agent-thinking', 'agent-task-list', 'agent-progress', 'adjustable-autonomy',
      'trust-calibration', 'progressive-disclosure',
    ],
    deleted: ['typewriter-effect', 'custom-cursor', 'text-scramble', 'particle-trail', 'chromatic-aberration'],
  },
  {
    id: 'google-material',
    name: 'Google Material Expressive',
    subtitle: 'Color tokens, elevation, and responsive touch controls',
    badge: 'Google',
    accent: '#ca8a04',
    favorites: [
      'color-tokens', 'typography-scale', 'layered-shadows', 'ripple-effect', 'morphing',
      'floating-action-button', 'bottom-sheet', 'responsive-grid', 'segmented-control', 'touch-slop',
    ],
    deleted: ['liquid-glass', 'neumorphism', 'custom-cursor', 'kinetic-typography', 'glitch-effect'],
  },
  {
    id: 'aws-console',
    name: 'AWS Cloud & Data Console',
    subtitle: 'Dense tables, faceted navigation, and reliable operations',
    badge: 'AWS',
    accent: '#ea580c',
    favorites: [
      'data-table', 'data-grid', 'faceted-navigation', 'breadcrumb', 'pagination', 'notification-center',
      'tabular-numerals', 'line-chart', 'idempotency', 'graceful-degradation',
    ],
    deleted: ['glassmorphism', 'parallax-scrolling', 'glitch-effect', 'magnetic-button', 'scroll-scrubbing'],
  },
  {
    id: 'linear-studio',
    name: 'Linear / Vercel Developer Studio',
    subtitle: 'Keyboard navigation, inline editing, and quick feedback',
    badge: 'Linear / Vercel',
    accent: '#7c3aed',
    favorites: [
      'command-palette', 'focus-management', 'inline-editing', 'optimistic-ui', 'undo-pattern',
      'project-board', 'drag-and-drop', 'skeleton', 'perceived-latency', 'flip-animation',
    ],
    deleted: ['aurora-gradient', 'neumorphism', 'glow-effect', 'particle-trail', 'text-marquee'],
  },
]
