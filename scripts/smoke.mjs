import { spawn } from 'node:child_process'
import { chromium } from 'playwright'

const server = spawn('npm', ['run', 'preview', '--', '--host', '127.0.0.1', '--port', '4177'], { shell: true, stdio: 'ignore' })
const delay = ms => new Promise(resolve => setTimeout(resolve, ms))
let browser
try {
  for (let i = 0; i < 40; i++) {
    try { const response = await fetch('http://127.0.0.1:4177/'); if (response.ok) break } catch { /* waiting for preview server */ }
    await delay(250)
  }
  browser = await chromium.launch({ headless: true, executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' })
  const pages = ['/', '/about', '/services', '/work', '/industries', '/contact', '/privacy']
  const widths = process.env.SMOKE_WIDTH ? [Number(process.env.SMOKE_WIDTH)] : [320, 375, 390, 768, 1024, 1440, 1920]
  const failures = []
  for (const width of widths) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 })
    for (const route of pages) {
      const response = await page.goto(`http://127.0.0.1:4177${route}`, { waitUntil: 'networkidle' })
      if (!response?.ok()) failures.push(`${route} at ${width}px: HTTP ${response?.status()}`)
      const state = await page.evaluate(() => ({ overflow: document.documentElement.scrollWidth > innerWidth, h1: document.querySelectorAll('h1').length, title: document.title }))
      if (state.overflow) {
        const offenders = await page.evaluate(() => [...document.querySelectorAll('body *')].filter(el => { const rect = el.getBoundingClientRect(); return rect.right > innerWidth + 1 && getComputedStyle(el).position !== 'fixed' }).slice(0, 8).map(el => `${el.tagName}.${el.className} (${Math.round(el.getBoundingClientRect().right)}px)`))
        failures.push(`${route} at ${width}px: horizontal overflow: ${offenders.join(', ')}`)
      }
      if (state.h1 !== 1) failures.push(`${route} at ${width}px: ${state.h1} h1 elements`)
      if (!state.title.includes('Web D3 Tech')) failures.push(`${route} at ${width}px: missing title`)
    }
    if (width === 390) {
      await page.goto('http://127.0.0.1:4177/', { waitUntil: 'networkidle' })
      await page.getByRole('button', { name: 'Open menu' }).click()
      await page.waitForTimeout(350)
      if (!(await page.getByRole('navigation', { name: 'Mobile navigation' }).isVisible())) failures.push('Mobile menu failed to open')
      await page.getByRole('button', { name: 'Close menu' }).click()
      await page.waitForTimeout(1000)
      await page.screenshot({ path: 'smoke-mobile.png', fullPage: true })
      await page.goto('http://127.0.0.1:4177/work', { waitUntil: 'networkidle' })
      await page.locator('.projects-page .project-image-button').first().click()
      const mobileDialog = page.getByRole('dialog', { name: 'Project screenshot gallery' })
      const mobileBounds = await mobileDialog.evaluate(element => element.getBoundingClientRect().width)
      if (!(await mobileDialog.isVisible()) || mobileBounds > width) failures.push('Mobile project lightbox is not usable')
      await mobileDialog.getByRole('button', { name: 'Close gallery' }).click()
    }
    if (width === 1440) {
      await page.goto('http://127.0.0.1:4177/', { waitUntil: 'networkidle' })
      await page.waitForTimeout(1000)
      if ((await page.locator('.hero-scene-canvas').getAttribute('data-webgl')) !== 'ready') failures.push('Desktop Three.js scene did not render')
      await page.screenshot({ path: 'smoke-desktop.png', fullPage: true })
      await page.goto('http://127.0.0.1:4177/work', { waitUntil: 'networkidle' })
      if (await page.locator('.projects-page .project-card').count() !== 4) failures.push('Completed portfolio count is not four')
      if (await page.locator('.concepts-section .project-card').count() !== 6) failures.push('Concept portfolio count is not six')
      for (const image of await page.locator('.project-image-button img').all()) {
        await image.scrollIntoViewIfNeeded()
        const loaded = await image.evaluate(img => img instanceof HTMLImageElement && img.decode().then(() => img.naturalWidth > 0).catch(() => false))
        if (!loaded) failures.push(`Project thumbnail failed to load: ${await image.getAttribute('src')}`)
      }
      await page.evaluate(() => scrollTo(0, 0))
      await page.screenshot({ path: 'smoke-work.png', fullPage: true })
      const firstProject = page.locator('.projects-page .project-image-button').first()
      await firstProject.click()
      const dialog = page.getByRole('dialog', { name: 'Project screenshot gallery' })
      if (!(await dialog.isVisible())) failures.push('Project lightbox did not open')
      if (!(await dialog.locator('img').evaluate(image => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0))) failures.push('Project lightbox image did not load')
      await page.keyboard.press('ArrowRight')
      if (!(await dialog.locator('figcaption').innerText()).includes('2 / 7')) failures.push('Project lightbox did not advance')
      await page.keyboard.press('Escape')
      if (await dialog.count()) failures.push('Project lightbox did not close with Escape')
    }
    await page.close()
  }
  console.log(failures.length ? failures.join('\n') : `Passed ${pages.length} routes at ${widths.length} viewport widths; mobile menu opens.`)
  process.exitCode = failures.length ? 1 : 0
} finally {
  await browser?.close()
  server.kill()
}
