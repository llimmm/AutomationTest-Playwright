// import { test, expect } from '@playwright/test';

// test.only('Check dropdown values', async ({ page }) => {
//     await page.goto('https://testautomationpractice.blogspot.com/');

//     // ambil semua option dalam dropdown
//     const options = await page.locator('#country option').allTextContents();

//     console.log(options); // biar keliatan di terminal semua isi dropdown

//     // cek apakah ada Indonesia
//     const hasIndonesia = options.includes('Indonesia');

//     // assertion
//     expect(hasIndonesia).toBeTruthy();
// });