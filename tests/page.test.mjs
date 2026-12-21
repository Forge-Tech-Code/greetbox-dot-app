// Checks specific to the Greetbox site, most of them rules from CLAUDE.md.
import { test, describe, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { chromium } from 'playwright'
import { site, loadPage, textOf, serveDist } from './lib.mjs'
import { site as siteInfo } from '../src/siteInfo.js'

const pages = site.pages.map((p) => ({ ...p, ...loadPage(p.path) }))

describe('page: Greetbox', () => {
  test('P01 no root-relative paths, which break under the github.io sub-path', () => {
    for (const { path, html } of pages) assert.doesNotMatch(html, /\s(?:href|src|srcset)="\/(?!\/)/, path)
  })

  test('P02 the Play buttons go to the listing in siteInfo.js', () => {
    const play = [...loadPage('/').document.querySelectorAll('a[href*="play.google.com"]')]
    assert.ok(play.length > 0, 'no Play button')
    for (const a of play) assert.equal(a.getAttribute('href'), siteInfo.playUrl)
  })
})

describe('page: Greetbox in the browser', () => {
  let server
  let browser
  before(async () => {
    server = await serveDist()
    browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
  })
  after(async () => {
    await browser?.close()
    await server?.close()
  })

  /** A fresh visitor. `outside` collects every request to another origin; all are blocked. */
  async function visit(urlPath, options = {}) {
    const context = await browser.newContext(options)
    const page = await context.newPage()
    const outside = []
    await page.route('**/*', (route) => {
      if (route.request().url().startsWith(server.origin)) return route.continue()
      outside.push(route.request().url())
      return route.abort()
    })
    await page.goto(server.origin + urlPath, { waitUntil: 'networkidle' })
    return { page, context, outside }
  }

  test('P03 nothing is loaded from another origin', async () => {
    for (const { path } of pages) {
      const { context, outside } = await visit(path)
      await context.close()
      assert.deepEqual(outside, [], path)
    }
  })

  test('P04 every page survives hydration under the github.io sub-path', async () => {
    for (const { path } of pages) {
      const context = await browser.newContext()
      const page = await context.newPage()
      const bad = []
      await page.route('**/*', async (route) => {
        const url = new URL(route.request().url())
        if (url.origin !== server.origin) return route.abort()
        if (!url.pathname.startsWith(site.subPath)) { bad.push(url.pathname); return route.abort() }
        const response = await route.fetch({ url: server.origin + url.pathname.slice(site.subPath.length - 1) })
        if (!response.ok()) bad.push(url.pathname)
        return route.fulfill({ response })
      })
      await page.goto(server.origin + site.subPath + path.slice(1), { waitUntil: 'networkidle' })
      const h1 = await page.locator('h1').allTextContents()
      await context.close()
      assert.deepEqual(bad, [], `${path}: requests outside the sub-path, or missing`)
      assert.deepEqual(h1, [textOf(loadPage(path).document.querySelector('h1'))], `${path} was replaced on hydration`)
    }
  })

  const link = (card) => `/card/#${Buffer.from(JSON.stringify(card)).toString('base64url')}`

  test('P05 a card in the link opens, with its words and picture, and nothing leaves the page', async () => {
    const { page, context, outside } = await visit(link({ scene: 'teacup', to: 'Zoë', from: 'Čika', title: 'Hi', message: '<b>Tea?</b>' }))
    assert.equal(await page.title(), 'A card for Zoë')
    await page.locator('.envelope').click()
    await page.locator('.card').waitFor()
    assert.equal(await page.locator('.message').textContent(), '<b>Tea?</b>')
    assert.equal(await page.locator('.from').textContent(), 'Čika')
    assert.ok((await page.request.get(`${server.origin}/card/painted/teacup.webp`)).ok())
    assert.ok(await page.locator('#own').isVisible())
    assert.deepEqual(outside, [])
    await context.close()
  })

  test('P06 a sympathy card opens quietly and does not ask to send one', async () => {
    const { page, context } = await visit(link({ scene: 'irises', to: 'Ann', from: 'Bo', title: 'Hi', message: 'Hi' }))
    await page.locator('.envelope.gentle').click()
    await page.locator('.card.fading').waitFor()
    assert.ok(await page.locator('#own').isHidden())
    await context.close()
  })

  test('P07 a cut-off link says so', async () => {
    for (const url of ['/card/', '/card/#eyJzY2']) {
      const { page, context } = await visit(url)
      assert.ok(await page.locator('#broken').isVisible(), url)
      assert.ok(await page.locator('#viewer').isHidden(), url)
      await context.close()
    }
  })

  test('P08 every picture a card needs is in the build', async () => {
    const cards = JSON.parse(readFileSync('dist/card/cards.js', 'utf8').match(/^const CARDS = (.*);$/m)[1])
    assert.ok(Object.keys(cards).length > 100)
    for (const [name, { painted }] of Object.entries(cards)) {
      for (const part of painted ? ['', '-light0', '-light1', '-light2'] : []) assert.ok(existsSync(`dist/card/painted/${name}${part}.webp`), name + part)
    }
  })

  test('P09 the sample card on the home page opens', async () => {
    const { page, context } = await visit('/')
    await page.locator('a[href*="card/#"]').click()
    await page.locator('.envelope').click()
    await page.locator('.card').waitFor()
    assert.match(await page.locator('.from').textContent(), /Grandma/)
    await context.close()
  })

  test('P10 a card link to the home page still opens the card', async () => {
    const { page, context } = await visit(link({ scene: 'teacup', to: 'Ann', from: 'Bo', title: 'Hi', message: 'Hi' }).replace('card/', ''))
    await page.locator('.envelope').waitFor()
    assert.equal(new URL(page.url()).pathname, '/card/')
    await context.close()
  })
})
