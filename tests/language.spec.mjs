// The language of the apps whose main page is English (Resume Roast and Roast Interview, the pages the
// Instagram profile links to): the page follows the browser's languages, in order, and anyone who is not
// English-first, or whose languages cannot be read, gets Spanish. The manual switch and the direct
// Spanish links keep working, and the "free for launch" message comes before any price.
import { test, expect } from '@playwright/test';
import { apps } from '../scripts/build.mjs';

const detecting = apps.filter((a) => a.detectLang);
// What the Instagram in-app browser sends as the referrer when it opens a link from a profile.
const FROM_INSTAGRAM = 'https://l.instagram.com/';

// Pretend the browser's languages are these (navigator.languages, as an in-app browser passes it on).
const speaking = async (page, languages) =>
  page.addInitScript((l) => {
    Object.defineProperty(navigator, 'languages', { get: () => l });
    Object.defineProperty(navigator, 'language', { get: () => l[0] });
  }, languages);

const cases = [
  ['Spanish (Colombia)', ['es-CO', 'es'], 'es'],
  ['Spanish only', ['es'], 'es'],
  ['English (US)', ['en-US', 'en'], 'en'],
  ['English (UK)', ['en-GB'], 'en'],
  ['French, which neither page is written in', ['fr-FR', 'fr'], 'es'],
  ['Portuguese', ['pt-BR'], 'es'],
  ['Spanish first, then English', ['es-419', 'en-US'], 'es'],
  ['English first, then Spanish', ['en-US', 'es-CO'], 'en'],
  ['French first, then English: the first one the page is written in', ['fr-FR', 'en-US'], 'en'],
  ['nothing the browser can tell', [], 'es'],
  ['a language tag that makes no sense', ['', 'x'], 'es'],
];

for (const app of detecting) {
  const en = '/' + app.paths.en;
  const es = '/' + app.paths.es;

  for (const [name, languages, want] of cases) {
    test(`${en} opened from Instagram in a browser in ${name} shows ${want === 'es' ? 'Spanish' : 'English'}`, async ({ page }) => {
      await speaking(page, languages);
      await page.goto(en, { referer: FROM_INSTAGRAM });
      await expect(page).toHaveURL(want === 'es' ? es : en);
      await expect(page.locator('html')).toHaveAttribute('lang', want);
      await expect(page.locator('.launch-tag')).toHaveText(want === 'es' ? 'Gratis por lanzamiento' : 'Free for launch');
    });
  }

  test(`${en} opened in a browser that cannot say its languages shows Spanish`, async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'languages', { get: () => { throw new Error('no languages'); } });
      Object.defineProperty(navigator, 'language', { get: () => { throw new Error('no language'); } });
    });
    await page.goto(en);
    await expect(page).toHaveURL(es);
  });

  test(`${en} keeps the query string and the anchor when it sends a visitor to Spanish`, async ({ page }) => {
    await speaking(page, ['es-CO']);
    await page.goto(`${en}?utm_source=instagram&fbclid=abc#faq`, { referer: FROM_INSTAGRAM });
    await expect(page).toHaveURL(`${es}?utm_source=instagram&fbclid=abc#faq`);
  });

  test(`${en} sends a Spanish visitor back to Instagram with one tap on back, not into a loop`, async ({ page }) => {
    await speaking(page, ['es-CO']);
    await page.goto('about:blank');
    await page.goto(en, { referer: FROM_INSTAGRAM });
    await expect(page).toHaveURL(es);
    await page.goBack();
    await expect(page).toHaveURL('about:blank');
  });

  test(`${en} declares as x-default the page a visitor in neither language ends up on`, async ({ page }) => {
    await speaking(page, ['fr-FR']);
    await page.goto(en, { referer: FROM_INSTAGRAM });
    const landed = page.url();
    for (const path of [en, es]) {
      await page.goto(path, { referer: 'http://127.0.0.1:4173/' });
      const declared = await page.locator('link[rel=alternate][hreflang=x-default]').getAttribute('href');
      expect(new URL(declared).pathname, `${path}: x-default in the page`).toBe(new URL(landed).pathname);
      await expect(page.locator('link[rel=alternate][hreflang=en]')).toHaveAttribute('href', new RegExp(`${en}$`));
      await expect(page.locator('link[rel=alternate][hreflang=es]')).toHaveAttribute('href', new RegExp(`${es}$`));
    }
    const inSitemap = await page.evaluate(async (paths) => {
      const xml = new DOMParser().parseFromString(await (await fetch('/sitemap.xml')).text(), 'application/xml');
      return [...xml.querySelectorAll('url')]
        .filter((u) => paths.includes(new URL(u.querySelector('loc').textContent).pathname))
        .map((u) => new URL([...u.children].find((c) => c.getAttribute('hreflang') === 'x-default').getAttribute('href')).pathname);
    }, [en, es]);
    expect(inSitemap, 'x-default in the sitemap').toEqual([new URL(landed).pathname, new URL(landed).pathname]);
  });

  test(`${es} is never redirected, so a direct Spanish link stays Spanish even in an English browser`, async ({ page }) => {
    await speaking(page, ['en-US']);
    await page.goto(es, { referer: FROM_INSTAGRAM });
    await expect(page).toHaveURL(es);
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  });

  test(`${es} switch to English in a Spanish browser stays English`, async ({ page }) => {
    await speaking(page, ['es-CO']);
    await page.goto(es);
    await page.locator('a.lang').click();
    await expect(page).toHaveURL(en);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('.launch-tag')).toHaveText('Free for launch');
    // And back to Spanish with the same switch.
    await page.locator('a.lang').click();
    await expect(page).toHaveURL(es);
  });

  test(`${en} in a Spanish browser reached from another page of the site stays English`, async ({ page }) => {
    await speaking(page, ['es-CO']);
    await page.goto(en, { referer: 'http://127.0.0.1:4173/' });
    await expect(page).toHaveURL(en);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test(`${en} and ${es} open with "free for launch" before any price`, async ({ page }) => {
    for (const [path, lang] of [[en, 'en'], [es, 'es']]) {
      await speaking(page, [lang]);
      await page.goto(path, { referer: 'http://127.0.0.1:4173/' });
      const launch = page.locator('.launch');
      await expect(launch).toBeVisible();
      await expect(launch).toBeInViewport({ ratio: 1 });
      // Nothing with a price sits above it, and the first price comes after it.
      const order = await page.evaluate(() => {
        const top = (el) => el.getBoundingClientRect().top + scrollY;
        const launch = top(document.querySelector('.launch'));
        const prices = [...document.querySelectorAll('.prices, .price-label')].map(top);
        const dollars = [...document.querySelectorAll('main *')].filter((n) => !n.children.length && /US\$/.test(n.textContent)).map(top);
        return { launch, first: Math.min(...prices, ...dollars) };
      });
      expect(order.launch, `${path}: the launch message is above the first price`).toBeLessThan(order.first);
      // The message fits the screen: no sideways scroll, and it does not run past the right edge.
      const box = await launch.boundingBox();
      const width = await page.evaluate(() => document.documentElement.clientWidth);
      expect(box.x + box.width, `${path}: the message stays inside the screen`).toBeLessThanOrEqual(width);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
      // The prices are still on the page, lower down.
      await expect(page.locator('.prices li').first()).toBeAttached();
      await expect(page.locator('.hero-copy .prices')).toHaveCount(0);
    }
  });
}

test('the other pages do not pick a language: only the apps that open in English do', async ({ page }) => {
  await speaking(page, ['es-CO']);
  for (const path of ['/en/', '/en/apps/', '/ojito/en/', '/roast-interview/privacy/', '/resume-roast/terms/']) {
    await page.goto(path, { referer: FROM_INSTAGRAM });
    await expect(page, `${path} is not redirected`).toHaveURL(path);
  }
});
