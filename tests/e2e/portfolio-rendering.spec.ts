import { test, expect } from '@playwright/test';

test.describe('Portfolio Rendering', () => {
  test('should render the homepage correctly', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Portfolio/);
    await expect(page.locator('h1')).toHaveText('Welcome to My Portfolio');
  });

  test('should render the projects section', async ({ page }) => {
    await page.goto('/projects');
    await expect(page.locator('h2')).toHaveText('Projects');
    const projectCards = page.locator('.project-card');
    await expect(projectCards).toHaveCountGreaterThan(0);
  });

  test('should render the blog section', async ({ page }) => {
    await page.goto('/blog');
    await expect(page.locator('h2')).toHaveText('Blog');
    const blogPosts = page.locator('.blog-post');
    await expect(blogPosts).toHaveCountGreaterThan(0);
  });

  test('should render the experience section', async ({ page }) => {
    await page.goto('/experience');
    await expect(page.locator('h2')).toHaveText('Experience');
    const experienceCards = page.locator('.experience-card');
    await expect(experienceCards).toHaveCountGreaterThan(0);
  });

  test('should render the contact section', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.locator('h2')).toHaveText('Contact Me');
    await expect(page.locator('form')).toBeVisible();
  });
});