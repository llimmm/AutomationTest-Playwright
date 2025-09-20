// import { test, expect } from '@playwright/test';

// test.only('Login to KlikToko Admin', async ({ page }) => {
//     // buka halaman login
//     await page.goto('https://adminkliktoko.my.id/login');


//     // isi username (pakai label Username)
//     await page.locator('input[name="name"]').click();

//     await page.locator('input[name="name"]').fill('admin');

//     // isi password (pakai label Password)

//     await page.locator('#password').click();

//     await page.locator('#password').fill('admin1234');

//     // klik tombol login
//     await page.getByRole("button", { name: "Login" }).click();

//     // assertion setelah login (contoh cek URL mengarah ke dashboard)
//     await expect(page).toHaveURL('https://adminkliktoko.my.id/');

//     await page.waitForTimeout(5000);


// });


