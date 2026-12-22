// Copyright (c) Meta Platforms, Inc. and affiliates.

/**
 * @file docs-hydration.spec.ts
 * @input Production docs pages with linked guidance and interactive themes,
 *   with hydration held then released
 * @output Regression proof that each page hydrates its server HTML and does
 *   not render it again
 * @position Docsite browser tests; the Vitest suite reads server markup and
 *   does not hydrate a page
 */

import {expect, test} from '@playwright/test';
import {expectTooltipsLive} from './liveTooltips';

const BRAND_GUIDE = 'make-astryx-match-your-brand';

for (const topic of [
  'elevation',
  'layout',
  BRAND_GUIDE,
  'principles',
  'styling-libraries',
  'typography',
]) {
  test(`/docs/${topic} keeps its server HTML when it hydrates`, async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', error => pageErrors.push(error.message));
    if (topic === BRAND_GUIDE) {
      await page.emulateMedia({colorScheme: 'dark'});
    }
    let resumeHydration = () => {};
    const hydration = new Promise<void>(resolve => {
      resumeHydration = resolve;
    });
    await page.route('**/_next/**/*.js*', async route => {
      await hydration;
      await route.continue();
    });

    try {
      await page.goto(`/docs/${topic}`, {waitUntil: 'domcontentloaded'});
      const main = page.locator('#astryx-app-shell-main');
      // The title, an element of the article's server HTML.
      const title = main.getByRole('heading', {level: 1});
      await expect(title).toBeVisible();
      const serverTitle = await title.elementHandle();
      // The form can remount independently of the title. Its dark accent
      // must already be visible before the theme picker can run.
      const save = main
        .locator('[data-astryx-theme="soft-studio"]')
        .getByRole('button', {name: 'Save', exact: true});
      const serverSave =
        topic === BRAND_GUIDE ? await save.elementHandle() : null;
      if (serverSave) {
        await expect(save).toHaveCSS('background-color', 'rgb(155, 133, 255)');
      }

      resumeHydration();
      // The article is live when its heading controls answer with their
      // tooltips.
      await expectTooltipsLive(
        page,
        main.getByRole('button', {name: /^Copy link to/}).first(),
      );

      // A page that React renders again gets new elements. A visitor then
      // loses scroll position and focus.
      const isServerTitleInPage = await serverTitle?.evaluate(
        element => element.isConnected,
      );
      expect(isServerTitleInPage).toBe(true);
      if (serverSave) {
        await save.click();
        await expect(
          main.getByText('Changes saved in this example only.'),
        ).toBeVisible();
        expect(await serverSave.evaluate(element => element.isConnected)).toBe(
          true,
        );
      }
      expect(pageErrors).toEqual([]);
    } finally {
      resumeHydration();
    }
  });
}
