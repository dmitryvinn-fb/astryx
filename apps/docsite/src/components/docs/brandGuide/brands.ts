// Copyright (c) Meta Platforms, Inc. and affiliates.

/**
 * @input The prebuilt Neutral theme and three brand variations.
 * @output Isolated shape/color previews and the three combined brand themes.
 * @position Interactive examples for /docs/make-astryx-match-your-brand.
 */

import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral/built';

export {neutralTheme};

export const shapeEditorial = defineTheme({
  name: 'shape-editorial',
  extends: neutralTheme,
  radius: {base: 4, multiplier: 0},
  typography: {
    scale: {base: 15, ratio: 1.25},
    heading: {family: 'Georgia', fallbacks: '"Times New Roman", Times, serif'},
    body: {family: 'Georgia', fallbacks: '"Times New Roman", Times, serif'},
  },
  components: {
    card: {
      base: {
        padding: 'var(--spacing-6)',
        borderWidth: '2px',
      },
    },
    button: {
      base: {
        borderRadius: 'var(--radius-none)',
        textTransform: 'uppercase',
        letterSpacing: '0.07em',
      },
    },
    badge: {
      base: {
        borderRadius: 'var(--radius-none)',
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
  typography: {
    scale: {base: 14, ratio: 1.18},
    heading: {family: 'ui-monospace', fallbacks: 'Menlo, monospace'},
  },
  components: {
    card: {
      base: {
        padding: 'var(--spacing-4)',
      },
    },
  },
});

export const shapeStudio = defineTheme({
  name: 'shape-studio',
  extends: neutralTheme,
  radius: {base: 4, multiplier: 1.5},
  components: {
    card: {
      base: {
        borderRadius: 'var(--radius-container)',
        padding: 'var(--spacing-6)',
      },
    },
    button: {
      base: {
        borderRadius: 'var(--radius-full)',
      },
    },
  },
});

type ThemeTokens = NonNullable<Parameters<typeof defineTheme>[0]['tokens']>;

const editorialTokens: ThemeTokens = {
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
};

const studioTokens: ThemeTokens = {
  '--color-background-body': ['#F8F5FF', '#14101E'],
  '--color-background-surface': ['#FFFDFB', '#1E182B'],
  '--color-background-card': ['#FFFFFF', '#211B30'],
  '--color-background-muted': ['#F1ECFE', '#2B2340'],
  '--color-text-primary': ['#1E1436', '#F4F0FF'],
  '--color-text-secondary': ['#5A4D78', '#B8AED4'],
  '--color-accent': ['#5B3CC4', '#9B85FF'],
  '--color-on-accent': ['#FFFFFF', '#140E26'],
  '--color-border': ['#DCD3F5', '#3D3259'],
};

const opsTokens: ThemeTokens = {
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
};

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

export const editorialInk = defineTheme({
  name: 'editorial-ink',
  extends: shapeEditorial,
  tokens: editorialTokens,
});

export const softStudio = defineTheme({
  name: 'soft-studio',
  extends: shapeStudio,
  tokens: studioTokens,
});

export const opsConsole = defineTheme({
  name: 'ops-console',
  extends: shapeOps,
  tokens: opsTokens,
});
