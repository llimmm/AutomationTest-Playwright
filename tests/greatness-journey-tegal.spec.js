// import { test, expect } from '@playwright/test';

// // Data nama anak muda Indonesia yang unik dan tidak umum
// const namaAnakMuda = [
//     'Rizki Aditya', 'Nadia Putri', 'Ardian Pratama', 'Sari Dewi', 'Fajar Nugroho',
//     'Lina Sari', 'Dimas Ramadhan', 'Maya Indira', 'Bayu Satria', 'Citra Maharani',
//     'Dito Prasetyo', 'Kezia Amanda', 'Rangga Wijaya', 'Sinta Permata', 'Aldo Firmansyah'
// ];

// // Data pengalaman inspiratif NON-IT (olahraga dan pencapaian personal) - HUMANIZED
// const pengalamanInspiratif = [
//     'Menang lomba futsal tingkat kabupaten dan jadi top scorer turnamen',
//     'Berhasil beli motor sendiri di umur 21 tahun dari hasil kerja part-time',
//     'Juara basket antar sekolah dan jadi pemain terbaik di final',
//     'Bikin komunitas sepakbola di kampung dan jadi pelatih anak-anak',
//     'Menang lomba renang gaya bebas tingkat kabupaten',
//     'Buka warung makan sendiri di usia 20 tahun dan udah punya 2 karyawan',
//     'Juara bulutangkis tingkat kecamatan dan mewakili kecamatan di kabupaten',
//     'Berhasil beli rumah kontrakan sendiri di umur 22 tahun',
//     'Menang lomba voli pantai dan jadi kapten tim yang bawa pulang tropi',
//     'Buka bengkel motor sendiri dan udah punya 3 mekanik',
//     'Juara tinju amatir tingkat kabupaten dan dapat gelar juara',
//     'Berhasil beli motor sport impian di umur 19 tahun dari hasil jualan online',
//     'Menang lomba lari 10K tingkat kabupaten dan jadi pelari tercepat',
//     'Buka toko pakaian dan udah punya 2 cabang dalam setahun',
//     'Mancing dapet ikan gede 15kg di sungai dan jadi viral di media sosial'
// ];

// test('Fill Greatness Journey Form - TEGAL (Non-IT Focus)', async ({ page }) => {
//     test.setTimeout(300000); // 5 menit timeout
//     console.log('🚀 Gas ke Tegal nih! Isi 15 form dengan cerita olahraga & pencapaian personal');

//     for (let i = 0; i < 15; i++) {
//         const nama = namaAnakMuda[i];
//         const pengalaman = pengalamanInspiratif[i];

//         console.log(`\n=== Form ${i + 1}/15 ===`);
//         console.log(`Nama: ${nama}`);
//         console.log(`Cerita: ${pengalaman}`);

//         // Buka halaman form
//         await page.goto('https://hangout.scmart.community/greatnessjourney/');
//         await page.waitForLoadState('networkidle');

//         // Pilih dropdown TEGAL
//         await page.waitForSelector('select', { timeout: 10000 });
//         await page.selectOption('select', { value: '9' }); // Tegal value 9
//         console.log('✅ Pilih Tegal');

//         // Isi nama
//         await page.waitForSelector('input[type="text"]', { timeout: 5000 });
//         await page.locator('input[type="text"]').first().fill(nama);
//         console.log('✅ Nama masuk');

//         // Isi pengalaman
//         await page.waitForSelector('textarea', { timeout: 5000 });
//         await page.locator('textarea').first().fill(pengalaman);
//         console.log('✅ Cerita masuk');

//         // Screenshot untuk liat hasil sebelum submit
//         await page.screenshot({ path: `tegal-form-${i + 1}.png` });
//         console.log(`✅ Screenshot ke-${i + 1} tersimpan`);

//         // SUBMIT FORM! 🚀
//         await page.locator('button[type="submit"], input[type="submit"], button:has-text("Submit")').first().click();
//         console.log(`🚀 FORM ${i + 1} BERHASIL DI-SUBMIT!`);

//         // Tunggu bentar untuk memastikan submit berhasil
//         await page.waitForTimeout(2000);

//         console.log(`=== Form ${i + 1} kelar ===`);
//     }

//     console.log('\n🎉 SEMUA 15 FORM TEGAL BERHASIL DI-SUBMIT!');
//     console.log('🚀 MISSION ACCOMPLISHED!');
// });
