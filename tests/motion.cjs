// npm install --no-save playwright && npx playwright install chromium webkit
// node tests/motion.cjs
const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const {resolve} = require('node:path');
const {chromium, webkit} = require('playwright');

async function check(browser, name, reduce) {
  const page = await browser.newPage({
    viewport: name === 'ferry' ? {width: 390, height: 844} : {width: 1280, height: 840},
    reducedMotion: reduce ? 'reduce' : 'no-preference'
  });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  // Keep clipboard tests isolated from the computer's clipboard.
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', {
    value: {async writeText(svg) {
      if (window.denyCopy) throw new Error('Permission denied');
      window.copiedSVG = svg;
    }}
  }));
  await page.goto(pathToFileURL(resolve(__dirname, '../examples', name, 'index.html')).href);
  if (name === 'ferry' && reduce) {
    // Animations embedded in an external SVG can escape document.getAnimations().
    const first = await page.screenshot();
    await page.waitForTimeout(220);
    assert(first.equals(await page.screenshot()), 'Harbour must remain still');
  }
  // Exercise interrupted changes in one task, before an animation can finish.
  const moving = await page.evaluate(name => {
    const press = selector => document.querySelector(selector).click();
    if (name === 'loom') {
      press('#library button:last-child');
      press('#library button:nth-child(2)');
      press('#copy');
    } else if (name === 'offprint') {
      press('#next');
      press('#prev');
      press('#next');
    } else {
      press('nav button:last-child');
      press('nav button:nth-child(2)');
      press('#reverse');
    }
    return document.getAnimations().length > 0;
  }, name);
  assert.equal(moving, !reduce, name + ' should respect reduced motion');
  if (name === 'loom') {
    const svg = await page.evaluate(() => window.copiedSVG);
    assert.equal(svg.match(/<path /g).length, 32);
    assert.doesNotMatch(svg, /opacity|animation/);
    assert.equal(await page.textContent('#feedback'), 'SVG copied');
    await page.waitForFunction(() => document.querySelector('#copy path').getAttribute('d') === 'M4 12L10 18L21 6');
    await page.evaluate(() => { window.denyCopy = true; });
    await page.locator('#copy').press('Enter');
    assert.match(await page.textContent('#feedback'), /unavailable/);
    await page.locator('#lines').press('ArrowRight');
    assert.equal(await page.locator('#drawing path').count(), 33);
  } else if (name === 'ferry') {
    assert.equal(await page.textContent('#from'), '青屿岛');
    assert.equal(await page.locator('nav [aria-pressed=true] i').count(), 1);
    assert.equal(await page.locator('#sailings button').count(), 4);
    await page.locator('#sailings button:enabled').first().press('Enter');
    assert(await page.locator('dialog').isVisible());
    await page.keyboard.press('Escape');
    assert(await page.locator('#sailings button:enabled').first().evaluate(b => b === document.activeElement));
  } else {
    assert.equal(await page.textContent('h1'), 'Soft Fold');
    assert.equal(await page.locator('#art ellipse').count(), 22);
  }
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.waitForFunction(() => document.getAnimations().length === 0);
  assert.deepEqual(errors, []);
  await page.close();
}

(async () => {
  for (const engine of [chromium, webkit]) {
    const browser = await engine.launch();
    try {
      for (const name of ['offprint', 'loom', 'ferry']) {
        for (const reduce of [false, true]) await check(browser, name, reduce);
        console.log(engine.name(), name, 'motion and reduced motion passed');
      }
    } finally {
      await browser.close();
    }
  }
})();
