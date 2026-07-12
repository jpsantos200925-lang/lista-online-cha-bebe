import { test, expect } from '@playwright/test'

test.describe('Admin Gift Management', () => {
  test.skip(!process.env.E2E_EMAIL || !process.env.E2E_PASSWORD, 'Skipping E2E tests - missing E2E_EMAIL/E2E_PASSWORD')

  test('admin can login and manage gifts', async ({ page }) => {
    // Go to admin login
    await page.goto('http://localhost:5173/admin/login')

    // Should see login form
    await expect(page.locator('text=Email')).toBeVisible()

    // Fill in credentials
    await page.fill('input[type="email"]', process.env.E2E_EMAIL || '')
    await page.fill('input[type="password"]', process.env.E2E_PASSWORD || '')

    // Submit login
    await page.click('button:has-text("Entrar")')

    // Should redirect to admin page
    await page.waitForURL('**/admin', { timeout: 10000 })
    await expect(page.locator('text=Gerenciar Presentes')).toBeVisible()

    // Should see the "Add Gift" button
    await expect(page.locator('text=Adicionar Presente')).toBeVisible()
  })

  test('admin can create a gift', async ({ page }) => {
    const email = process.env.E2E_EMAIL || ''
    const password = process.env.E2E_PASSWORD || ''

    if (!email || !password) {
      test.skip()
    }

    // Go to admin login
    await page.goto('http://localhost:5173/admin/login')

    // Login
    await page.fill('input[type="email"]', email)
    await page.fill('input[type="password"]', password)
    await page.click('button:has-text("Entrar")')

    // Wait for admin page
    await page.waitForURL('**/admin', { timeout: 10000 })

    // Click add gift button
    await page.click('text=Adicionar Presente')

    // Fill in gift form
    await page.fill('input[placeholder*="ex: Fraldas"]', 'Meu Presente de Teste')
    await page.fill('input[placeholder="5"]', '3')

    // Submit form
    await page.click('button:has-text("Criar Presente")')

    // Should show the new gift
    await expect(page.locator('text=Meu Presente de Teste')).toBeVisible()
  })
})
