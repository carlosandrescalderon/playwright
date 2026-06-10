import { test, expect } from '@playwright/test';

test('Mi primer test: verificar el login fallido', async ({ page }) => {

  // Ir a la página web
  await page.goto('https://practice.expandtesting.com/login');

  // Ingresar usuario
  await page.getByLabel('Username').fill('usuario_falso');

  // Ingresar contraseña
  await page.getByLabel('Password').fill('clave123');

  // Clic en Login
  await page.getByRole('button', { name: 'Login' }).click();

  // Validación del mensaje de error
  const mensajeError = page.locator('#flash');

  // Verificamos que contenga el texto esperado
  await expect(mensajeError).toContainText('Your username is invalid!');
});