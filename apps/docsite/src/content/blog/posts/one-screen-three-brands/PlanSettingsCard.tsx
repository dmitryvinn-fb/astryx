// Copyright (c) Meta Platforms, Inc. and affiliates.

/**
 * @file PlanSettingsCard.tsx
 * @input An optional `brandLabel` shown in the subtitle.
 * @output A compact workspace billing settings screen composed solely from
 *   standard `@astryxdesign/core` components, with no hardcoded brand colors,
 *   fonts, or border radii.
 * @position Post-local example asset for `one-screen-three-brands`: not an
 *   Astryx component, exported from no package, and resolvable only by this
 *   post's `tsx live` examples.
 */

import {useState} from 'react';
import {Badge} from '@astryxdesign/core/Badge';
import {Banner} from '@astryxdesign/core/Banner';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {
  SegmentedControl,
  SegmentedControlItem,
} from '@astryxdesign/core/SegmentedControl';
import {Switch} from '@astryxdesign/core/Switch';
import {Text} from '@astryxdesign/core/Text';
import {TextInput} from '@astryxdesign/core/TextInput';
import {VStack} from '@astryxdesign/core/VStack';

export function PlanSettingsCard({brandLabel}: {brandLabel?: string}) {
  const [cadence, setCadence] = useState('annual');
  const [email, setEmail] = useState('billing@acme.dev');
  const [autoPause, setAutoPause] = useState(true);
  const [saved, setSaved] = useState(false);

  const price = cadence === 'annual' ? '$38 / seat' : '$48 / seat';

  return (
    /* Omitting padding lets each active theme control card density */
    <Card maxWidth={560} style={{width: '100%'}}>
      <VStack gap={2}>
        <HStack
          gap={2}
          style={{justifyContent: 'space-between', alignItems: 'center'}}>
          <VStack gap={0}>
            <Heading level={3}>Workspace plan</Heading>
            <Text type="supporting" color="secondary">
              {brandLabel ?? 'Pro Team'} · {price}
            </Text>
          </VStack>
          <Badge
            variant="info"
            label={cadence === 'annual' ? 'Save 20%' : 'Flexible'}
          />
        </HStack>

        <HStack gap={3} style={{alignItems: 'flex-end', flexWrap: 'wrap'}}>
          <div style={{flex: '1 1 200px'}}>
            <TextInput
              label="Billing contact"
              type="email"
              value={email}
              onChange={v => {
                setEmail(v);
                setSaved(false);
              }}
            />
          </div>
          <SegmentedControl
            label="Billing cadence"
            value={cadence}
            onChange={v => {
              setCadence(v);
              setSaved(false);
            }}>
            <SegmentedControlItem value="monthly" label="Monthly" />
            <SegmentedControlItem value="annual" label="Annual" />
          </SegmentedControl>
        </HStack>

        <Banner
          status={saved ? 'success' : 'info'}
          title={
            saved
              ? `Preferences saved for ${email}`
              : `Next invoice: ${price} (${cadence})`
          }
        />

        <HStack
          gap={2}
          style={{
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
          }}>
          <Switch
            label="Auto-pause idle previews"
            value={autoPause}
            onChange={v => {
              setAutoPause(v);
              setSaved(false);
            }}
          />
          <HStack gap={2}>
            <Button
              variant="secondary"
              label="Reset"
              onClick={() => {
                setCadence('annual');
                setEmail('billing@acme.dev');
                setAutoPause(true);
                setSaved(false);
              }}
            />
            <Button
              variant="primary"
              label="Save"
              onClick={() => setSaved(true)}
            />
          </HStack>
        </HStack>
      </VStack>
    </Card>
  );
}
