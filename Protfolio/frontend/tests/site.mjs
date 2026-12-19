import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { env } from 'node:process'
import { chromium } from 'playwright-core'
import { preview } from 'vite'
import { projects } from '../src/data/projects.js'

const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
let browser
try {
  browser = await chromium.launch({ channel: env.BROWSER_CHANNEL || 'msedge' })
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 844 }, reducedMotion: 'reduce' })
    const failures = []
    page.on('pageerror', error => failures.push(error.message))
    page.on('response', r => { if (r.status() >= 400) failures.push(r.url()) })
    await page.goto(server.resolvedUrls.local[0])
    await page.locator('h1').waitFor()
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))

    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('.download').click(),
    ])
    assert.deepEqual(await readFile(await download.path()), await readFile('public/Sami-Khan-CV.pdf'))

    await page.getByRole('link', { name: 'Selected work' }).click()
    await page.locator('.archive-more').click()
    assert.equal(await page.locator('.work-card').count(), projects.length)
    for (const project of projects.filter(p => p.preview)) {
      await page.locator('.work-card button').filter({ hasText: project.title }).click()
      await page.locator('.device img').evaluate(img => img.decode())
      await page.locator('dialog').getByRole('button', { name: 'Mobile', exact: true }).click()
      await page.locator('.device img').evaluate(img => img.decode())
      await page.keyboard.press('Escape')
    }
    await page.locator('header .talk').click()
    await page.locator('.arcade canvas').waitFor()
    assert.deepEqual(failures, [])
    await page.close()
    console.log('Portfolio checks passed at ' + width + 'px')
  }
} finally {
  await browser?.close()
  server.httpServer.close()
}
