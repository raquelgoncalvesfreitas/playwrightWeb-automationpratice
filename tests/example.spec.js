// @ts-check
import { test, expect } from '@playwright/test';

test.describe('Automation Practice - Testes Básicos', () => {
  
test('Login + Logout', async ({ page }) => {
    await page.goto('https://www.automationpratice.com.br/');
    await page.getByRole('link', { name: ' Login' }).click();
    await page.locator('#user').click();
    await page.locator('#user').fill('kelfreitas@gmail.com');
    await page.locator('#password').click();
    await page.locator('#password').fill('teste123');
    await page.getByRole('button', { name: 'login' }).click();
    await page.getByRole('heading', { name: 'Login realizado' }).click();
    await page.getByRole('button', { name: 'OK' }).click();

    await page.getByRole('link', { name: ' logout' }).click();
    await page.getByRole('heading', { name: 'Logout Sucessfull' }).click();
    await page.getByRole('button', { name: 'OK' }).click();
});

});
