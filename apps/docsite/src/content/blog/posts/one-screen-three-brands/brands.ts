// Copyright (c) Meta Platforms, Inc. and affiliates.

/**
 * @file brands.ts
 * @input `defineTheme` from `@astryxdesign/core/theme` and built-in base themes.
 * @output Isolated shape/color lever themes plus three complete custom brand
 *   themes (`editorialInk`, `softStudio`, `opsConsole`) and re-exported
 *   `neutralTheme` and `matchaTheme` for `one-screen-three-brands` live demos.
 * @position Post-local example asset for `one-screen-three-brands`.
 */

import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral/built';
import {matchaTheme} from '@astryxdesign/theme-matcha/built';

export {neutralTheme, matchaTheme};

// ── Lever 1: Shape, typography, and component overrides only (neutral colors) ──

export const shapeEditorial = defineTheme({
  name: 'shape-editorial',
  extends: neutralTheme,
  radius: {base: 0, multiplier: 0},
  motion: {tempo: 0.85, character: 'crisp'},
  typography: {
    scale: {base: 15, ratio: 1.25},
    heading: {family: 'Georgia', fallbacks: '"Times New Roman", Times, serif'},
    body: {family: 'Georgia', fallbacks: '"Times New Roman", Times, serif'},
  },
  components: {
    card: {base: {padding: '20px', borderWidth: '2px'}},
    button: {
      base: {
        borderRadius: '0px',
        textTransform: 'uppercase',
        letterSpacing: '0.07em',
      },
    },
    badge: {
      base: {
        borderRadius: '0px',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
      },
    },
  },
});

export const shapeOps = defineTheme({
  name: 'shape-ops',
  extends: neutralTheme,
  radius: {base: 4, multiplier: 1},
  motion: {tempo: 0.8, character: 'crisp'},
  typography: {
    scale: {base: 14, ratio: 1.18},
    heading: {
      family: '"SF Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
      fallbacks: 'monospace',
    },
  },
  components: {
    card: {base: {padding: '16px'}},
  },
});

export const shapeStudio = defineTheme({
  name: 'shape-studio',
  extends: neutralTheme,
  radius: {base: 10, multiplier: 1.5},
  motion: {tempo: 1.15, character: 'expressive'},
  components: {
    card: {base: {borderRadius: '24px', padding: '22px'}},
    button: {base: {borderRadius: '9999px'}},
  },
});

// ── Lever 2: Color tokens only ([light, dark] tuples, neutral shape/type) ──

const editorialTokens = {
  '--color-background-body': ['#F4F0E6', '#0E0E0D'],
  '--color-background-surface': ['#FAF8F3', '#161513'],
  '--color-background-card': ['#FAF8F3', '#161513'],
  '--color-background-muted': ['#EDE8DB', '#21201D'],
  '--color-text-primary': ['#111110', '#F5F2EB'],
  '--color-text-secondary': ['#4A4740', '#B5B0A4'],
  '--color-accent': ['#111110', '#F5F2EB'],
  '--color-on-accent': ['#FAF8F3', '#111110'],
  '--color-border': ['#1C1B18', '#4F4C44'],
  '--color-border-emphasized': ['#111110', '#8A8579'],
} as const;

const studioTokens = {
  '--color-background-body': ['#F8F5FF', '#14101E'],
  '--color-background-surface': ['#FFFDFB', '#1E182B'],
  '--color-background-card': ['#FFFFFF', '#211B30'],
  '--color-background-muted': ['#F1ECFE', '#2B2340'],
  '--color-text-primary': ['#1E1436', '#F4F0FF'],
  '--color-text-secondary': ['#5A4D78', '#B8AED4'],
  '--color-accent': ['#5B3CC4', '#9B85FF'],
  '--color-on-accent': ['#FFFFFF', '#140E26'],
  '--color-border': ['#DCD3F5', '#3D3259'],
} as const;

const opsTokens = {
  '--color-background-body': ['#F2F5F8', '#090D12'],
  '--color-background-surface': ['#FFFFFF', '#0F151D'],
  '--color-background-card': ['#FFFFFF', '#131B24'],
  '--color-background-muted': ['#E7EDF3', '#1B2531'],
  '--color-text-primary': ['#0D1821', '#E6EDF3'],
  '--color-text-secondary': ['#4A5C6A', '#8B9EB0'],
  '--color-accent': ['#0F766E', '#2DD4BF'],
  '--color-on-accent': ['#FFFFFF', '#042F2E'],
  '--color-border': ['#CBD5E1', '#273545'],
  '--color-border-emphasized': ['#94A3B8', '#3B4F66'],
} as const;

export const paletteEditorial = defineTheme({
  name: 'palette-editorial',
  extends: neutralTheme,
  tokens: editorialTokens,
});

export const paletteStudio = defineTheme({
  name: 'palette-studio',
  extends: neutralTheme,
  tokens: studioTokens,
});

export const paletteOps = defineTheme({
  name: 'palette-ops',
  extends: neutralTheme,
  tokens: opsTokens,
});

// ── Finale: Complete custom brands combining both levers ──

export const editorialInk = defineTheme({
  name: 'editorial-ink',
  extends: neutralTheme,
  radius: {base: 0, multiplier: 0},
  motion: {tempo: 0.85, character: 'crisp'},
  typography: {
    scale: {base: 15, ratio: 1.25},
    heading: {family: 'Georgia', fallbacks: '"Times New Roman", Times, serif'},
    body: {family: 'Georgia', fallbacks: '"Times New Roman", Times, serif'},
  },
  tokens: editorialTokens,
  components: {
    card: {
      base: {
        padding: '24px',
        borderWidth: '2px',
        borderColor: 'var(--color-border-emphasized)',
      },
    },
    button: {
      base: {
        borderRadius: '0px',
        textTransform: 'uppercase',
        letterSpacing: '0.07em',
      },
    },
    badge: {
      base: {
        borderRadius: '0px',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
      },
    },
  },
});

export const softStudio = defineTheme({
  name: 'soft-studio',
  extends: neutralTheme,
  radius: {base: 10, multiplier: 1.5},
  motion: {tempo: 1.15, character: 'expressive'},
  tokens: studioTokens,
  components: {
    card: {base: {borderRadius: '24px', padding: '22px'}},
    button: {base: {borderRadius: '9999px'}},
  },
});

export const opsConsole = defineTheme({
  name: 'ops-console',
  extends: neutralTheme,
  radius: {base: 4, multiplier: 1},
  motion: {tempo: 0.8, character: 'crisp'},
  typography: {
    scale: {base: 14, ratio: 1.18},
    heading: {
      family: '"SF Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
      fallbacks: 'monospace',
    },
  },
  tokens: opsTokens,
  components: {
    card: {base: {padding: '16px'}},
  },
});
