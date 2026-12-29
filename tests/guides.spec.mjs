// The guides in Spanish (hoja de vida and job interview), on a phone and a desktop. Each guide shows
// its title and its answer on the first screen, has a table of contents that reaches every section,
// links only to guides that exist, ends with the quiet block of its app (that app's launch message,
// as its page says it, and its store buttons), and its structured data says only what the page
// shows: an Article with its title, and an FAQPage only when the page shows those questions.
// The index lists every guide by topic; the Spanish home and the Spanish pages of the apps with
// guides link to them; every guide is in the sitemap. tests/site.spec.mjs also runs its
// accessibility and layout checks on every guide, since they are all in the sitemap.
import { readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';
import { apps, home, guides, guidePages } from '../scripts/build.mjs';

const SITE = 'https://tutosapp.co/';
const index = '/' + guides.paths.es;
const pathOf = (href) => new URL(href).pathname;
const ldOf = async (page) =>
  (await page.locator('script[type="application/ld+json"]').allTextContents()).flatMap((t) => {
    const data = JSON.parse(t);
    return data['@graph'] ?? [data];
  });

for (const { path, guide, app, title, faq } of guidePages) {
  test(`/${path} answers on the first screen, links its guides and ends with ${app.name}`, async ({ page }) => {
    await page.goto('/' + path);
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    expect(await page.evaluate(() => scrollY)).toBe(0);

    // The title and the start of the answer, before any scroll.
    const h1 = page.locator('main h1');
    await expect(h1).toHaveText(title);
    await expect(h1).toBeInViewport({ ratio: 1 });
    await expect(page.locator('.guide-answer')).toBeInViewport();
    // In Spanish only: no language switch.
    await expect(page.locator('.nav .lang')).toHaveCount(0);

    // The table of contents lists every section and each link lands on it.
    const sections = page.locator('.guide-body h2');
    const n = await sections.count();
    expect(n, 'sections').toBeGreaterThan(1);
    const links = page.locator('.toc a');
    await expect(links).toHaveCount(n);
    for (let i = 0; i < n; i++) await expect(links.nth(i)).toHaveAttribute('href', `#${await sections.nth(i).getAttribute('id')}`);
    await links.nth(n - 1).click();
    await expect(sections.nth(n - 1)).toBeInViewport();

    // Links between guides were all resolved, and every link inside the site works.
    const hrefs = await page.locator('main a[href]').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
    expect(hrefs.filter((h) => h.startsWith('guide:'))).toEqual([]);
    const related = await page.locator('.guide-related .guide-card a').evaluateAll((as) => as.map((a) => a.href));
    expect(related.map(pathOf)).toEqual(guide.related.map((slug) => `${index}${slug}/`));
    const inside = await page.locator('main a[href]').evaluateAll((as) => as.map((a) => a.href).filter((h) => h.startsWith(location.origin)));
    for (const href of new Set(inside.map((h) => h.split('#')[0]))) expect((await page.request.get(href)).status(), href).toBe(200);

    // The app comes in only at the end: the last thing in the page, with its launch message as its
    // page says it, its live stores and a link to its Spanish page.
    const block = page.locator('main > :last-child');
    await expect(block).toHaveClass(/guide-app/);
    await expect(block.locator('.launch-tag')).toHaveText(app.es.launch[0]);
    await expect(block.locator('.launch-text')).toHaveText(app.es.launch[1]);
    const live = Object.values(app.stores).filter((s) => s.status === 'live').map((s) => s.url);
    expect((await block.locator('.store').evaluateAll((as) => as.map((a) => a.href))).sort()).toEqual(live.sort());
    expect(pathOf(await block.locator('a', { hasText: app.name }).last().evaluate((a) => a.href))).toBe('/' + app.paths.es);

    // Structured data: the article, its breadcrumb, and an FAQPage only with the questions it shows.
    const ld = await ldOf(page);
    const article = ld.find((d) => d['@type'] === 'Article');
    expect(article.headline).toBe(title);
    expect(article.url).toBe(SITE + path);
    expect(article.datePublished).toBe(guide.published);
    expect(ld.some((d) => d['@type'] === 'BreadcrumbList')).toBe(true);
    const faqPage = ld.find((d) => d['@type'] === 'FAQPage');
    if (faq.length) {
      expect(faqPage.mainEntity.map((q) => q.name)).toEqual(faq.map(([q]) => q));
      const shown = await page.locator('#preguntas-frecuentes ~ h3').allTextContents();
      expect(shown).toEqual(faq.map(([q]) => q));
    } else {
      expect(faqPage).toBeUndefined();
    }
  });
}

test('the guides index lists every guide by topic', async ({ page }) => {
  await page.goto(index);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.locator('main h1')).toBeInViewport({ ratio: 1 });
  for (const [key, [id]] of Object.entries(guides.es.topics)) {
    const cards = await page.locator(`#${id} .guide-card a`).evaluateAll((as) => as.map((a) => a.href));
    expect(cards.map(pathOf), id).toEqual(guidePages.filter((g) => g.guide.topic === key).map((g) => '/' + g.path));
  }
  const ld = await ldOf(page);
  expect(ld[0].mainEntity.itemListElement.map((i) => i.url)).toEqual(guidePages.map((g) => SITE + g.path));
});

test('the Spanish home links to the guides', async ({ page }) => {
  await page.goto('/' + home.paths.es);
  const link = page.locator('.foot a', { hasText: guides.es.footLabel });
  expect(pathOf(await link.evaluate((a) => a.href))).toBe(index);
});

for (const app of apps.filter((a) => guidePages.some((g) => g.app === a))) {
  test(`${app.name}'s Spanish page links to its guides`, async ({ page }) => {
    await page.goto('/' + app.paths.es);
    const cards = await page.locator('#guias .guide-card a').evaluateAll((as) => as.map((a) => a.href));
    expect(cards.map(pathOf)).toEqual(guidePages.filter((g) => g.app === app).map((g) => '/' + g.path));
    expect(pathOf(await page.locator('#guias a', { hasText: guides.es.all }).evaluate((a) => a.href))).toBe(index);
  });
}

test('every guide is in the sitemap', () => {
  const sitemap = readFileSync(new URL('../site/sitemap.xml', import.meta.url), 'utf8');
  for (const p of [guides.paths.es, ...guidePages.map((g) => g.path)]) expect(sitemap).toContain(`<loc>${SITE}${p}</loc>`);
});
