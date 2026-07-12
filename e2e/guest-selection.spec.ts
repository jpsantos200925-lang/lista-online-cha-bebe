import { test, expect } from '@playwright/test'

test.describe('Guest Selection Flow', () => {
  test('guest can browse and select a gift', async ({ page }) => {
    // Start on the gift selection page
    await page.goto('http://localhost:5173')

    // Should see the page title
    await expect(page.locator('text=Chá de Bebê')).toBeVisible()

    // Should see gift cards (if there are gifts in the database)
    const giftCards = page.locator('[class*="border"][class*="rounded-lg"]')
    const count = await giftCards.count()

    if (count > 0) {
      // Click on the first gift
      const firstGift = giftCards.first()
      await firstGift.click()

      // Should show name form
      await expect(page.locator('text=Qual é seu nome')).toBeVisible()

      // Fill in name
      await page.fill('input[placeholder*="ex: Maria"]', 'João da Silva')

      // Submit
      await page.click('button:has-text("Confirmar Presente")')

      // Should show confirmation
      await expect(page.locator('text=Presente Confirmado')).toBeVisible()

      // Reload and should still see confirmation (not full catalog)
      await page.reload()
      await expect(page.locator('text=Presente Confirmado')).toBeVisible()
    }
  })
})
