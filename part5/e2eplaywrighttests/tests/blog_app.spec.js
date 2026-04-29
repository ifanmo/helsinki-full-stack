import { test, expect } from '@playwright/test'
import { loginWith, createBlog } from './helpers'

const describe = test.describe
const beforeEach = test.beforeEach

describe('Blog app', () => {
    beforeEach(async ({ page, request }) => {
        await request.post('http://localhost:3003/api/testing/reset')
        await request.post('http://localhost:3003/api/users', {
            data: {
                name: 'alex',
                username: 'alex',
                password: 'password'
            }
        })
        await page.goto('http://localhost:5173')
    })

    test('Login form is shown', async({ page }) => {
        await expect(page.getByText('Log in to the application')).toBeVisible()
        const textboxes = await page.getByRole('textbox').all()
        await expect(textboxes[0]).toBeVisible()
        await expect(textboxes[1]).toBeVisible()

    })

    describe('Login', () => {
        test('succeeds with the correct credentials', async({ page }) => {
            await loginWith(page, 'alex', 'password')
            await expect(page.getByText('alex logged in')).toBeVisible()

        })

        test('fails with wrong credentials', async({ page }) => {
            await loginWith(page, 'alex', 'wrongpassword')
            await expect(page.getByText('Wrong username or password')).toBeVisible()

        })

        describe('When logged in', () => {
            beforeEach(async ({ page }) => {
                await loginWith(page, 'alex', 'password')
            })

            test('a new blog can be created', async({ page }) => {
                await createBlog(page, 'blog1', 'author1', 'blog.com')
                const blogDiv = await page.locator('.blog')
                await expect(blogDiv).toContainText('blog1')
            })

            describe('and a blog exists', () => {
                beforeEach(async ({ page }) => {
                    await createBlog(page, 'blog2', 'author1', 'blog.com')
                })

                test('a blog can be liked', async ({ page }) => {
                    await page.getByRole('button', {name: 'Show'}).click()
                    await page.getByRole('button', { name: 'Like'}).click()
                    await expect(page.getByText('Likes: 1')).toBeVisible()
                })

                test('a blog can be deleted', async ({ page }) => {
                    page.on('dialog', dialog => dialog.accept())
                    await page.getByRole('button', { name: 'Show'}).click()
                    await page.getByRole('button', { name: 'Delete'}).click()
                    await expect(page.locator('.blog')).toHaveCount(0);

                })
            })

        })
    })
})