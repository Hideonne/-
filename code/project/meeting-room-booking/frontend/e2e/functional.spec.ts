import { test, expect } from '@playwright/test'

const BASE_URL = 'http://localhost:5173'
const USER = { username: 'user', password: '123456' }
const ADMIN = { username: 'admin', password: '123456' }

test.describe('会议室预订系统 - 完整功能测试', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL)
  })

  test('1. 未登录访问 - 应跳转登录页', async ({ page }) => {
    await page.goto(BASE_URL + '/booking')
    await expect(page).toHaveURL(/\/login/)
    await expect(page.locator('text=登录')).toBeVisible()
    await expect(page.locator('input[placeholder*="用户名"]')).toBeVisible()
  })

  test('2. 登录(user) - 成功跳转预订页', async ({ page }) => {
    await page.fill('input[placeholder*="用户名"]', USER.username)
    await page.fill('input[placeholder*="密码"]', USER.password)
    await page.click('button:has-text("登录")')
    await expect(page).toHaveURL(/\/booking/)
    await expect(page.locator('text=预订会议室')).toBeVisible()
    await expect(page.locator('text=会议室预订系统')).toBeVisible()
  })

  test('3. 预订会议室 - 选择会议室、填表单、提交', async ({ page }) => {
    await page.fill('input[placeholder*="用户名"]', USER.username)
    await page.fill('input[placeholder*="密码"]', USER.password)
    await page.click('button:has-text("登录")')
    await expect(page).toHaveURL(/\/booking/)

    const bookBtn = page.locator('button:has-text("预订")').first()
    await bookBtn.waitFor({ state: 'visible', timeout: 5000 })
    await bookBtn.click()

    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    const dateStr = tomorrow.toISOString().slice(0, 10)

    await page.fill('input[placeholder*="选择日期"]', dateStr)
    await page.locator('.el-input').filter({ has: page.locator('input[placeholder*="开始时间"]') }).click()
    await page.locator('.el-time-panel__content').locator('text=09').first().click()
    await page.locator('.el-time-panel__content').locator('text=00').first().click()
    await page.locator('.el-time-panel__content').locator('text=10').first().click()
    await page.locator('.el-time-panel__content').locator('text=00').first().click()
    await page.fill('input[placeholder*="会议主题"]', 'E2E测试会议')
    await page.locator('.el-input-number').filter({ has: page.locator('input') }).fill('5')

    await page.click('button:has-text("确定")')
    await expect(page.locator('.el-message--success')).toBeVisible({ timeout: 5000 })
    await expect(page).toHaveURL(/\/my-bookings/)
  })

  test('4. 我的预订 - 查看列表、取消预订', async ({ page }) => {
    await page.fill('input[placeholder*="用户名"]', USER.username)
    await page.fill('input[placeholder*="密码"]', USER.password)
    await page.click('button:has-text("登录")')
    await page.goto(BASE_URL + '/my-bookings')
    await expect(page.locator('text=我的预订')).toBeVisible()

    const table = page.locator('.el-table')
    await expect(table).toBeVisible()

    const cancelBtn = page.locator('button:has-text("取消")').first()
    if (await cancelBtn.isVisible()) {
      await cancelBtn.click()
      await page.locator('.el-message-box__btns button:has-text("确定")').click()
      await expect(page.locator('.el-message--success')).toBeVisible({ timeout: 5000 })
    }
  })

  test('5. 退出登录', async ({ page }) => {
    await page.fill('input[placeholder*="用户名"]', USER.username)
    await page.fill('input[placeholder*="密码"]', USER.password)
    await page.click('button:has-text("登录")')
    await expect(page).toHaveURL(/\/booking/)
    await page.click('button:has-text("退出")')
    await expect(page).toHaveURL(/\/login/)
    await expect(page.locator('text=登录')).toBeVisible()
  })

  test('6. 登录(admin) - 管理员', async ({ page }) => {
    await page.fill('input[placeholder*="用户名"]', ADMIN.username)
    await page.fill('input[placeholder*="密码"]', ADMIN.password)
    await page.click('button:has-text("登录")')
    await expect(page).toHaveURL(/\/booking/)
    await expect(page.locator('text=管理')).toBeVisible()
    await expect(page.locator('text=会议室管理')).toBeVisible()
  })

  test('7. 会议室管理 - 列表、新增、编辑', async ({ page }) => {
    await page.fill('input[placeholder*="用户名"]', ADMIN.username)
    await page.fill('input[placeholder*="密码"]', ADMIN.password)
    await page.click('button:has-text("登录")')
    await page.goto(BASE_URL + '/admin/rooms')
    await expect(page.locator('text=会议室管理')).toBeVisible()
    await expect(page.locator('button:has-text("新增会议室")')).toBeVisible()

    await page.click('button:has-text("新增会议室")')
    await page.fill('input[placeholder*="会议室名称"]', 'E2E测试会议室')
    await page.fill('input[placeholder*="如：3楼东区"]', '测试楼层')
    await page.locator('.el-input-number input').fill('10')
    await page.click('button:has-text("确定")')
    await expect(page.locator('.el-message--success')).toBeVisible({ timeout: 5000 })

    const editBtn = page.locator('button:has-text("编辑")').first()
    if (await editBtn.isVisible()) {
      await editBtn.click()
      await page.locator('input[placeholder*="会议室名称"]').fill('E2E测试会议室(已编辑)')
      await page.click('button:has-text("确定")')
      await expect(page.locator('.el-message--success')).toBeVisible({ timeout: 5000 })
    }
  })

  test('8. 预订管理 - 列表、筛选、取消', async ({ page }) => {
    await page.fill('input[placeholder*="用户名"]', ADMIN.username)
    await page.fill('input[placeholder*="密码"]', ADMIN.password)
    await page.click('button:has-text("登录")')
    await page.goto(BASE_URL + '/admin/bookings')
    await expect(page.locator('text=预订管理')).toBeVisible()
    await expect(page.locator('.el-table')).toBeVisible()

    await page.locator('.el-select').first().click()
    await page.locator('.el-select-dropdown__item').first().click()
    await page.click('button:has-text("查询")')
    await page.waitForTimeout(500)

    const cancelBtn = page.locator('button:has-text("取消")').first()
    if (await cancelBtn.isVisible()) {
      await cancelBtn.click()
      await page.locator('.el-message-box__btns button:has-text("确定")').click()
      await expect(page.locator('.el-message--success')).toBeVisible({ timeout: 5000 })
    }
  })

  test('9. 统计报表 - 使用率、趋势、热门图表', async ({ page }) => {
    await page.fill('input[placeholder*="用户名"]', ADMIN.username)
    await page.fill('input[placeholder*="密码"]', ADMIN.password)
    await page.click('button:has-text("登录")')
    await page.goto(BASE_URL + '/admin/stats')
    await expect(page.locator('text=统计报表')).toBeVisible()
    await expect(page.locator('text=会议室使用率')).toBeVisible()
    await expect(page.locator('text=预订趋势')).toBeVisible()
    await expect(page.locator('text=热门会议室')).toBeVisible()
    await expect(page.locator('.chart canvas, .chart')).toBeVisible({ timeout: 5000 })
  })

  test('10. 退出', async ({ page }) => {
    await page.fill('input[placeholder*="用户名"]', ADMIN.username)
    await page.fill('input[placeholder*="密码"]', ADMIN.password)
    await page.click('button:has-text("登录")')
    await page.click('button:has-text("退出")')
    await expect(page).toHaveURL(/\/login/)
  })
})
