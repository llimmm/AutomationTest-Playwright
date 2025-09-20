import { test, expect } from '@playwright/test';

test.only('date picker scenario', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    const month = "March";
    const year = 2025;
    const date = "20"; // harus string biar gampang banding

    await page.locator('#datepicker').click();

    // Loop dengan batas maksimum (24 bulan = 2 tahun)
    for (let i = 0; i < 24; i++) {
        const mon = (await page.locator('.ui-datepicker-month').innerText()).trim();
        const yea = parseInt((await page.locator('.ui-datepicker-year').innerText()).trim());

        if (mon === month && yea === year) {
            break;
        }

        await page.locator('[title="Next"]').click();
    }

    // Pilih tanggal
    const allDates = await page.$$('//a[@class="ui-state-default"]');

    for (const d1 of allDates) {
        const dayText = (await d1.innerText()).trim();
        if (dayText === date) {
            await d1.click();
            expect(await d1.isVisible()).toBeTruthy();
            break;
        }
    }

    await page.waitForTimeout(4000); // cuma biar kelihatan sebelum close
});
