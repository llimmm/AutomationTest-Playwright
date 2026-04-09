// import { test, expect } from '@playwright/test';

// test('date picker scenario', async ({ page }) => {
//     await page.goto('https://testautomationpractice.blogspot.com/');

//     const targetMonth = 'March';
//     const targetYear = 2025;
//     const targetDate = '20';

//     const monthMap = {
//         January: '01', February: '02', March: '03', April: '04',
//         May: '05', June: '06', July: '07', August: '08',
//         September: '09', October: '10', November: '11', December: '12'
//     };

//     // buka datepicker dan pastikan muncul
//     await page.locator('#datepicker').click();
//     const datepickerRoot = page.locator('.ui-datepicker');
//     await expect(datepickerRoot).toBeVisible();

//     // baca month/year yang sedang tampil
//     const currentMonthName = (await page.locator('.ui-datepicker-month').innerText()).trim();
//     const currentYear = parseInt((await page.locator('.ui-datepicker-year').innerText()).trim(), 10);

//     const currentMonthIndex = parseInt(monthMap[currentMonthName], 10);
//     const targetMonthIndex = parseInt(monthMap[targetMonth], 10);

//     // hitung selisih bulan (positif -> Next, negatif -> Prev)
//     const monthsDiff = (targetYear - currentYear) * 12 + (targetMonthIndex - currentMonthIndex);

//     if (monthsDiff !== 0) {
//         const navTitle = monthsDiff > 0 ? 'Next' : 'Prev';
//         for (let i = 0; i < Math.abs(monthsDiff); i++) {
//             // fallback ke locator kalau getByTitle tidak ditemukan:
//             const nav = page.getByTitle(navTitle).first();
//             if (await nav.count() === 0) {
//                 await page.locator(`[title="${navTitle}"]`).click();
//             } else {
//                 await nav.click();
//             }
//         }
//     }

//     // verifikasi bahwa kita sudah di bulan/tahun tujuan
//     await expect(page.locator('.ui-datepicker-month')).toHaveText(targetMonth);
//     await expect(page.locator('.ui-datepicker-year')).toHaveText(String(targetYear));

//     // pilih hari (gunakan konteks calendar supaya tidak salah klik elemen lain)
//     const dateLocator = page.locator('.ui-datepicker-calendar').getByText(targetDate, { exact: true });
//     await expect(dateLocator).toBeVisible();
//     await dateLocator.click();

//     // assert format input: mm/dd/yyyy (sesuai snapshot situs)
//     const expectedValue = `${monthMap[targetMonth]}/${targetDate.padStart(2, '0')}/${targetYear}`;
//     await expect(page.locator('#datepicker')).toHaveValue(expectedValue);
// });
