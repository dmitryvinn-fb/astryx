---
title: 'One screen, three brands: making Astryx look nothing like Astryx'
description: 'Start from one default Astryx screen, layer shape, typography, and light/dark color tokens one lever at a time, and combine them into three distinct product brands without touching component JSX.'
date: '2026-12-17'
type: 'guide'
authors:
  - 'dmitryvinn'
tags:
  - 'Theming'
  - 'Design'
  - 'Components'
  - 'Guide'
relatedDocs:
  - title: 'Theming overview'
    href: '/docs/theme'
  - title: 'Author a theme'
    href: '/docs/author-a-theme'
  - title: 'Use a theme'
    href: '/docs/use-a-theme'
  - title: 'Theme gallery'
    href: '/themes'
---

The most common pushback against adopting any component library is visual sameness: _"If we adopt Astryx, won't our product just look like Astryx?"_

That happens when a design system couples component behavior to one house aesthetic. Astryx separates the two: components own accessibility, keyboard navigation, and interaction states, while `defineTheme` owns shape, typography, motion, semantic color tokens, and per-component overrides.

In this guide, we start with **one standard Astryx screen** — a workspace billing card — and build up to three completely different product brands one lever at a time, without changing a single line of component JSX.

## Step 1: Start with the baseline screen

Here is `PlanSettingsCard` rendered with Astryx's default `neutralTheme`. Notice that even before you write a single custom token, light and dark mode work out of the box — try clicking the sun/moon icon in the corner and interacting with the controls.

```tsx live
import {useState} from 'react';
import {Moon, Sun} from 'lucide-react';
import {Button} from '@astryxdesign/core/Button';
import {HStack} from '@astryxdesign/core/HStack';
import {Text} from '@astryxdesign/core/Text';
import {Theme} from '@astryxdesign/core/theme';
import {PlanSettingsCard} from './PlanSettingsCard';
import {neutralTheme} from './brands';

export default function BaselineDemo() {
  const [mode, setMode] = useState<'light' | 'dark'>('light');

  return (
    <Theme>
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}>
        <div
          style={{
            padding: '6px 12px',
            borderBottom: '1px solid var(--color-border)',
            background: 'var(--color-background-surface)',
          }}>
          <HStack
            style={{justifyContent: 'space-between', alignItems: 'center'}}>
            <Text type="supporting" color="secondary">
              Default Neutral theme · {mode === 'light' ? 'Light' : 'Dark'} mode
            </Text>
            <Button
              size="sm"
              variant="ghost"
              isIconOnly
              icon={mode === 'light' ? <Moon size={16} /> : <Sun size={16} />}
              label={
                mode === 'light'
                  ? 'Switch to dark mode'
                  : 'Switch to light mode'
              }
              tooltip={
                mode === 'light'
                  ? 'Switch to dark mode'
                  : 'Switch to light mode'
              }
              onClick={() => setMode(m => (m === 'light' ? 'dark' : 'light'))}
            />
          </HStack>
        </div>
        <Theme theme={neutralTheme} mode={mode}>
          <div
            style={{
              flex: 1,
              width: '100%',
              boxSizing: 'border-box',
              padding: '12px 16px',
              background: 'var(--color-background-body)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <PlanSettingsCard brandLabel="Neutral" />
          </div>
        </Theme>
      </div>
    </Theme>
  );
}
```

Look at what is **missing** from `PlanSettingsCard.tsx`: no hex colors, no font families, no border radii, and no `padding` prop on `<Card>`. Omitting `padding` lets each active theme's `components.card.base.padding` control density.

```tsx
export function PlanSettingsCard({brandLabel}: {brandLabel?: string}) {
  const [cadence, setCadence] = useState('annual');
  const [email, setEmail] = useState('billing@acme.dev');
  const [autoPause, setAutoPause] = useState(true);
  const [saved, setSaved] = useState(false);

  return (
    <Card maxWidth={560} style={{width: '100%'}}>
      <VStack gap={2}>
        {/* Heading, Badge, TextInput, SegmentedControl, Banner, Switch, Buttons */}
      </VStack>
    </Card>
  );
}
```

We will not edit this component again for the rest of the guide.

## Step 2: Change shape, typography, and component overrides

Most "that looks like a component library" tells come from **geometry and type**, not color. `defineTheme` exposes three structural levers on top of `extends: neutralTheme`:

- **`radius: {base, multiplier}`** — sets the corner scale across inputs, controls, and cards.
- **`typography`** — sets heading/body families and the modular type scale (`scale: {base, ratio}`).
- **`components`** — overrides individual component bases (like pill buttons or uppercase tracked print buttons) without wrapping or forking them.

```tsx
// Editorial Ink geometry: sharp 0px corners, Georgia serif, uppercase buttons
const shapeEditorial = defineTheme({
  name: 'shape-editorial',
  extends: neutralTheme,
  radius: {base: 0, multiplier: 0},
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
```

Toggle the three shape profiles below — **same neutral colors**, only geometry, typography, and component overrides change:

```tsx live
import {useState} from 'react';
import {Badge} from '@astryxdesign/core/Badge';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {
  SegmentedControl,
  SegmentedControlItem,
} from '@astryxdesign/core/SegmentedControl';
import {Text} from '@astryxdesign/core/Text';
import {TextInput} from '@astryxdesign/core/TextInput';
import {Theme} from '@astryxdesign/core/theme';
import {VStack} from '@astryxdesign/core/VStack';
import {shapeEditorial, shapeOps, shapeStudio} from './brands';

const SHAPES = [
  {
    id: 'editorial',
    label: 'Sharp 0px · Serif',
    theme: shapeEditorial,
    note: 'radius: 0 · Georgia · uppercase buttons',
  },
  {
    id: 'ops',
    label: 'Tight 4px · Mono',
    theme: shapeOps,
    note: 'radius: 4 · SF Mono headings · 16px card',
  },
  {
    id: 'studio',
    label: 'Soft Pill · 24px',
    theme: shapeStudio,
    note: 'radius: 10 × 1.5 · 24px card · 9999px pills',
  },
];

export default function ShapeAndTypeDemo() {
  const [shapeId, setShapeId] = useState('editorial');
  const [plan, setPlan] = useState('annual');
  const [handle, setHandle] = useState('acme-design');
  const active = SHAPES.find(s => s.id === shapeId) ?? SHAPES[0];

  return (
    <Theme>
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}>
        <div
          style={{
            padding: '6px 12px',
            borderBottom: '1px solid var(--color-border)',
            background: 'var(--color-background-surface)',
          }}>
          <HStack gap={1} style={{flexWrap: 'wrap', alignItems: 'center'}}>
            {SHAPES.map(s => (
              <Button
                key={s.id}
                size="sm"
                variant={s.id === shapeId ? 'primary' : 'secondary'}
                label={s.label}
                onClick={() => setShapeId(s.id)}
              />
            ))}
          </HStack>
        </div>
        <Theme theme={active.theme} mode="light">
          <div
            style={{
              flex: 1,
              padding: '16px',
              background: 'var(--color-background-body)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Card maxWidth={540} style={{width: '100%'}}>
              <VStack gap={3}>
                <HStack
                  style={{
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                  <VStack gap={0}>
                    <Heading level={3}>Geometry &amp; type preview</Heading>
                    <Text type="supporting" color="secondary">
                      {active.note}
                    </Text>
                  </VStack>
                  <Badge variant="info" label="Live tokens" />
                </HStack>
                <HStack
                  gap={3}
                  style={{alignItems: 'flex-end', flexWrap: 'wrap'}}>
                  <div style={{flex: '1 1 180px'}}>
                    <TextInput
                      label="Workspace slug"
                      value={handle}
                      onChange={setHandle}
                    />
                  </div>
                  <SegmentedControl
                    label="Cadence"
                    value={plan}
                    onChange={setPlan}>
                    <SegmentedControlItem value="monthly" label="Monthly" />
                    <SegmentedControlItem value="annual" label="Annual" />
                  </SegmentedControl>
                </HStack>
                <HStack gap={2} style={{justifyContent: 'flex-end'}}>
                  <Button variant="secondary" label="Cancel" />
                  <Button variant="primary" label="Apply tokens" />
                </HStack>
              </VStack>
            </Card>
          </div>
        </Theme>
      </div>
    </Theme>
  );
}
```

## Step 3: Layer semantic `[light, dark]` color tokens

Next, add color. Every semantic color token in `defineTheme` accepts a `[light, dark]` tuple that compiles to CSS `light-dark()`. You author one palette object instead of maintaining separate light and dark stylesheets:

```tsx
tokens: {
  '--color-background-body': ['#F8F5FF', '#14101E'],
  '--color-background-card': ['#FFFFFF', '#211B30'],
  '--color-text-primary': ['#1E1436', '#F4F0FF'],
  '--color-accent': ['#5B3CC4', '#9B85FF'],
  '--color-on-accent': ['#FFFFFF', '#140E26'],
  '--color-border': ['#DCD3F5', '#3D3259'],
}
```

Switch palettes and click the sun/moon icon below to see **color tokens alone** (back on neutral geometry) adapt across both light and dark modes:

```tsx live
import {useState} from 'react';
import {Moon, Sun} from 'lucide-react';
import {Banner} from '@astryxdesign/core/Banner';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {HStack} from '@astryxdesign/core/HStack';
import {Switch} from '@astryxdesign/core/Switch';
import {Text} from '@astryxdesign/core/Text';
import {Theme} from '@astryxdesign/core/theme';
import {VStack} from '@astryxdesign/core/VStack';
import {paletteEditorial, paletteOps, paletteStudio} from './brands';

const PALETTES = [
  {
    id: 'editorial',
    label: 'Ink Paper',
    theme: paletteEditorial,
    swatches: [
      '--color-background-body',
      '--color-background-card',
      '--color-accent',
      '--color-border',
    ],
  },
  {
    id: 'studio',
    label: 'Soft Plum',
    theme: paletteStudio,
    swatches: [
      '--color-background-body',
      '--color-background-card',
      '--color-accent',
      '--color-border',
    ],
  },
  {
    id: 'ops',
    label: 'Ops Teal',
    theme: paletteOps,
    swatches: [
      '--color-background-body',
      '--color-background-card',
      '--color-accent',
      '--color-border',
    ],
  },
];

export default function ColorTuplesDemo() {
  const [paletteId, setPaletteId] = useState('studio');
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  const [enabled, setEnabled] = useState(true);
  const active = PALETTES.find(p => p.id === paletteId) ?? PALETTES[0];

  return (
    <Theme>
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}>
        <div
          style={{
            padding: '6px 12px',
            borderBottom: '1px solid var(--color-border)',
            background: 'var(--color-background-surface)',
          }}>
          <HStack
            style={{justifyContent: 'space-between', alignItems: 'center'}}>
            <HStack gap={1}>
              {PALETTES.map(p => (
                <Button
                  key={p.id}
                  size="sm"
                  variant={p.id === paletteId ? 'primary' : 'secondary'}
                  label={p.label}
                  onClick={() => setPaletteId(p.id)}
                />
              ))}
            </HStack>
            <Button
              size="sm"
              variant="ghost"
              isIconOnly
              icon={mode === 'light' ? <Moon size={16} /> : <Sun size={16} />}
              label={
                mode === 'light'
                  ? 'Switch to dark mode'
                  : 'Switch to light mode'
              }
              tooltip={
                mode === 'light'
                  ? 'Switch to dark mode'
                  : 'Switch to light mode'
              }
              onClick={() => setMode(m => (m === 'light' ? 'dark' : 'light'))}
            />
          </HStack>
        </div>
        <Theme theme={active.theme} mode={mode}>
          <div
            style={{
              flex: 1,
              padding: '16px',
              background: 'var(--color-background-body)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Card maxWidth={540} style={{width: '100%'}}>
              <VStack gap={3}>
                <HStack gap={2} style={{flexWrap: 'wrap'}}>
                  {active.swatches.map(token => (
                    <div
                      key={token}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '4px 8px',
                        borderRadius: 6,
                        border: '1px solid var(--color-border)',
                        background: 'var(--color-background-surface)',
                      }}>
                      <span
                        style={{
                          width: 14,
                          height: 14,
                          borderRadius: 3,
                          background: `var(${token})`,
                          border: '1px solid var(--color-border)',
                          display: 'inline-block',
                        }}
                      />
                      <Text type="supporting" color="secondary">
                        {token.replace('--color-', '')}
                      </Text>
                    </div>
                  ))}
                </HStack>
                <Banner
                  status="info"
                  title={`${active.label} in ${mode} mode — resolved automatically via light-dark()`}
                />
                <HStack
                  style={{
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                  <Switch
                    label="Use theme accent"
                    value={enabled}
                    onChange={setEnabled}
                  />
                  <Button variant="primary" label="Accent action" />
                </HStack>
              </VStack>
            </Card>
          </div>
        </Theme>
      </div>
    </Theme>
  );
}
```

## Step 4: Put it all together — one screen, five looks

Now combine both levers — **shape + typography + density + `[light, dark]` color tuples** — back onto the exact `PlanSettingsCard` from Step 1.

| Layer                             | Editorial Ink                        | Soft Studio                            | Ops Console                               |
| --------------------------------- | ------------------------------------ | -------------------------------------- | ----------------------------------------- |
| **Radius**                        | `0px` everywhere                     | `base: 10`, `24px` cards, pill buttons | `4px` tight geometry                      |
| **Typography**                    | Georgia serif (`15px`, `1.25` ratio) | Inherited sans                         | Monospace headings (`14px`, `1.18` ratio) |
| **Density (`card.base.padding`)** | `24px` + 2px ink rule                | `22px` soft surface                    | `16px` compact                            |
| **Color mode**                    | `[light, dark]` tuples               | `[light, dark]` tuples                 | `[light, dark]` tuples                    |
| **Component JSX**                 | **0 lines changed**                  | **0 lines changed**                    | **0 lines changed**                       |

Switch across all three custom brands (plus Astryx's built-in **Neutral** and **Matcha** presets) and flip light and dark mode with the icon in the corner:

```tsx live
import {useState} from 'react';
import {Moon, Sun} from 'lucide-react';
import {Button} from '@astryxdesign/core/Button';
import {HStack} from '@astryxdesign/core/HStack';
import {Theme} from '@astryxdesign/core/theme';
import {PlanSettingsCard} from './PlanSettingsCard';
import {
  editorialInk,
  matchaTheme,
  neutralTheme,
  opsConsole,
  softStudio,
} from './brands';

const BRANDS = [
  {
    id: 'editorial',
    label: 'Editorial Ink',
    theme: editorialInk,
    defaultMode: 'light' as const,
  },
  {
    id: 'studio',
    label: 'Soft Studio',
    theme: softStudio,
    defaultMode: 'light' as const,
  },
  {
    id: 'ops',
    label: 'Ops Console',
    theme: opsConsole,
    defaultMode: 'dark' as const,
  },
  {
    id: 'neutral',
    label: 'Neutral',
    theme: neutralTheme,
    defaultMode: 'light' as const,
  },
  {
    id: 'matcha',
    label: 'Matcha',
    theme: matchaTheme,
    defaultMode: 'light' as const,
  },
];

export default function AllBrandsDemo() {
  const [brandId, setBrandId] = useState('editorial');
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  const active = BRANDS.find(b => b.id === brandId) ?? BRANDS[0];

  return (
    <Theme>
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}>
        <div
          style={{
            padding: '6px 12px',
            borderBottom: '1px solid var(--color-border)',
            background: 'var(--color-background-surface)',
          }}>
          <HStack
            gap={2}
            style={{
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
            }}>
            <HStack gap={1} style={{flexWrap: 'wrap'}}>
              {BRANDS.map(b => (
                <Button
                  key={b.id}
                  size="sm"
                  variant={b.id === brandId ? 'primary' : 'secondary'}
                  label={b.label}
                  onClick={() => {
                    setBrandId(b.id);
                    setMode(b.defaultMode);
                  }}
                />
              ))}
            </HStack>
            <Button
              size="sm"
              variant="ghost"
              isIconOnly
              icon={mode === 'light' ? <Moon size={16} /> : <Sun size={16} />}
              label={
                mode === 'light'
                  ? 'Switch to dark mode'
                  : 'Switch to light mode'
              }
              tooltip={
                mode === 'light'
                  ? 'Switch to dark mode'
                  : 'Switch to light mode'
              }
              onClick={() => setMode(m => (m === 'light' ? 'dark' : 'light'))}
            />
          </HStack>
        </div>
        <Theme theme={active.theme} mode={mode}>
          <div
            style={{
              flex: 1,
              width: '100%',
              boxSizing: 'border-box',
              padding: '12px 16px',
              background: 'var(--color-background-body)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <PlanSettingsCard brandLabel={active.label} />
          </div>
        </Theme>
      </div>
    </Theme>
  );
}
```

## Taking a custom theme to production

During prototyping (and in the live sandboxes above), `defineTheme` injects its generated CSS at runtime so you can iterate immediately. When you're ready to ship a custom theme with zero runtime style injection:

```bash
npx astryx theme build
```

That compiles your `defineTheme` definition into a static CSS stylesheet (`data-astryx-theme="..."`), leaving the exact same component tree untouched — whether it was written by your team or generated by a coding agent.

To explore every token, palette generator, and component override target, head to [Author a theme](/docs/author-a-theme), browse the built-in presets in the [Theme gallery](/themes), or experiment directly in the [Playground](/playground).
