const { chromium } = require('playwright')

const BASE = 'http://localhost:5173'
const shots = []
const consoleErrors = []

async function main() {
  const browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text())
  })
  page.on('pageerror', (err) => consoleErrors.push(String(err)))

  // Market page
  await page.goto(BASE + '/', { waitUntil: 'networkidle' })
  await page.waitForSelector('text=USD reference rates')
  await page.screenshot({ path: 'shots/01-market.png' })

  // Hover the primary CTA (Connect wallet) to check the dot-wipe/arrow swap
  await page.hover('button:has-text("Connect wallet")')
  await page.waitForTimeout(400)
  await page.screenshot({ path: 'shots/02-cta-hover.png' })

  // Click Watchlist nav tab, check sliding pill mid/after transition
  await page.click('nav[aria-label="Primary navigation"] >> text=Watchlist')
  await page.waitForTimeout(120)
  await page.screenshot({ path: 'shots/03-nav-pill-mid.png' })
  await page.waitForTimeout(400)
  await page.screenshot({ path: 'shots/04-watchlist.png' })

  // Toggle List/Grid pill in watchlist toolbar (if present)
  const gridBtn = page.locator('div[aria-label="Watchlist view"] button:has-text("Grid")')
  if (await gridBtn.count()) {
    await gridBtn.click()
    await page.waitForTimeout(120)
    await page.screenshot({ path: 'shots/05-view-pill-mid.png' })
    await page.waitForTimeout(400)
    await page.screenshot({ path: 'shots/06-watchlist-grid.png' })
  }

  // Token detail page
  await page.goto(BASE + '/token/KII', { waitUntil: 'networkidle' }).catch(() => {})
  await page.waitForTimeout(300)
  await page.screenshot({ path: 'shots/07-token-detail.png' })

  // Styleguide page (Motion section demo)
  await page.goto(BASE + '/styleguide', { waitUntil: 'networkidle' })
  await page.waitForSelector('text=Motion')
  const motionHeading = page.locator('text=Motion').first()
  await motionHeading.scrollIntoViewIfNeeded()
  await page.waitForTimeout(200)
  await page.screenshot({ path: 'shots/08-styleguide-motion.png' })

  // Exercise the slot-text toggle demo
  const toggleBtn = page.locator('text=Status roll — try it').locator('xpath=following::button[1]')
  if (await toggleBtn.count()) {
    await toggleBtn.click()
    await page.waitForTimeout(150)
    await page.screenshot({ path: 'shots/09-slot-text-roll.png' })
  }

  // Exercise the embedded WatchlistToolbar demo pill
  const demoGrid = page.locator('text=Sliding pill — try it').locator('xpath=following::button[text()="Grid"][1]')
  if (await demoGrid.count()) {
    await demoGrid.click()
    await page.waitForTimeout(400)
    await page.screenshot({ path: 'shots/10-styleguide-pill-toggled.png' })
  }

  await browser.close()

  console.log('CONSOLE_ERRORS:', JSON.stringify(consoleErrors))
}

main().catch((err) => {
  console.error('SCRIPT_FAILED', err)
  process.exit(1)
})
