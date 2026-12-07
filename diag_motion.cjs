const { chromium } = require('playwright')

async function main() {
  const browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' })

  const ruleCount = await page.evaluate(() => {
    let count = 0
    let scaleRules = []
    for (const sheet of document.styleSheets) {
      let rules
      try {
        rules = sheet.cssRules
      } catch {
        continue
      }
      for (const rule of rules) {
        count++
        if (rule.cssText && rule.cssText.includes('scale-')) scaleRules.push(rule.cssText.slice(0, 160))
      }
    }
    return { count, scaleRules: scaleRules.slice(0, 10) }
  })
  console.log('TOTAL_RULES:', ruleCount.count)
  console.log('SCALE_RULES:', JSON.stringify(ruleCount.scaleRules, null, 2))

  const before = await page.evaluate(() => {
    const btn = [...document.querySelectorAll('button')].find((b) => b.textContent.includes('Connect wallet'))
    const dot = btn.querySelector('span span')
    return { btnClass: btn.className, dotClass: dot ? dot.className : null, dotTransform: dot ? getComputedStyle(dot).transform : null }
  })
  console.log('BEFORE:', JSON.stringify(before, null, 2))

  await page.hover('button:has-text("Connect wallet")')
  await page.waitForTimeout(350)

  const after = await page.evaluate(() => {
    const btn = [...document.querySelectorAll('button')].find((b) => b.textContent.includes('Connect wallet'))
    const dot = btn.querySelector('span span')
    return { dotTransform: dot ? getComputedStyle(dot).transform : null, matches: window.matchMedia('(hover: hover) and (pointer: fine)').matches }
  })
  console.log('AFTER:', JSON.stringify(after, null, 2))

  await browser.close()
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
