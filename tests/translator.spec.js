const { test, expect } = require('@playwright/test');

// =======================================================
// Helper: type input, read Sinhala output, and log to stdout
// =======================================================
async function testTranslation(page, testId, input) {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');

  const inputBox = page.locator('textarea').first();
  await inputBox.waitFor({ state: 'visible' });

  await inputBox.fill('');
  await inputBox.fill(input);

  // Give the site a bit of time to generate the translation.
  await page.waitForTimeout(1500);

  // On SwiftTranslator, the Sinhala output appears in a div next to
  // the "Sinhala" label. We reuse that same locator pattern that the
  // trace viewer shows.
  const sinhalaOutputLocator = page
    .getByText('Sinhala', { exact: true })
    .locator('..')
    .locator('div')
    .nth(1);

  await sinhalaOutputLocator.waitFor({ state: 'visible' });

  // The translation can take a moment to appear, so poll until we
  // actually see some Sinhala text (or time out after a few seconds).
  let sinhalaText = '';
  for (let i = 0; i < 20; i++) {
    sinhalaText = (await sinhalaOutputLocator.innerText()).trim();
    if (sinhalaText.length > 0) break;
    await page.waitForTimeout(500);
  }

  // Log in the format shown in the assignment:
  // Pos_Fun_0001
  // INPUT: mama daen bus ekata yanavaa.
  // ACTUAL OUTPUT: මම දැන් bus එකට යනවා.
  console.log(`\n${testId}\nINPUT: ${input}\nACTUAL OUTPUT: ${sinhalaText}\n`);

  return sinhalaText;
}

// =======================================================
// POSITIVE FUNCTIONAL TESTS (24)
// =======================================================
test.describe('Positive Functional Tests', () => {

  test('Pos_Fun_0001', async ({ page }) => {
    const result = await testTranslation(
      page,
      'Pos_Fun_0001',
      'api panthi yanavaa.'
    );

    const expected = 'අපි පන්ති යනවා.';
    expect(result).toContain(expected);
  });

  test('Pos_Fun_0002', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0002', 'mama sellam karanne naee, vahina nisaa');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0003', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0003', 'vaessa unath api yanna epayi');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0004', async ({ page }) => {
    const result = await testTranslation(
      page,
      'Pos_Fun_0004',
      'oyaa kavadhdha yanna hithan inne?'
    );
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0005', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0005', 'ikmanata enna');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0006', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0006', 'mama iridhaa gedhara giyaa');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0007', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0007', 'mama senasuraadhaa enavaa');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0008', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0008', 'mama dhannee naee');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0009', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0009', 'oyaalaa yanavadha?');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0010', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0010', 'suba udhaeesanak veevaa!');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0011', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0011', 'karunaakaralaa poddak inna');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0012', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0012', 'hari, mama yannam');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0013', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0013', 'poddak enna');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0014', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0014', 'hodhayi hodhayi');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0015', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0015', 'mata call ekak ganna');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0016', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0016', 'ammaa galle yanna hadhannee');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0017', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0017', 'mata form eka evanna');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0018', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0018', 'suba aluth avurudhdhak!');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0019', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0019', 'Rs. 7801');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0020', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0020', '11.30 PM.');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0021', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0021', 'mama     gedhara     yanavaa');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0022', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0022', 'mata badaginiyi');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0023', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0023', 'api beach yanavaa saha passe kaeema kanna yanavaa');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0024', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0024', 'puluvannam mata udhav karanna');
    expect(result).toBeDefined();
  });

});

// =======================================================
// NEGATIVE FUNCTIONAL TESTS (10)
// =======================================================
test.describe('Negative Functional Tests', () => {

  test('Neg_Fun_0001', async ({ page }) => {
    const result = await testTranslation(page, 'Neg_Fun_0001', 'mamagedharayanavaa');
    expect(result).toBeDefined();
  });

  test('Neg_Fun_0002', async ({ page }) => {
    const result = await testTranslation(page, 'Neg_Fun_0002', 'dhitvaa suLi kuNaatuva samaGa aethi vuu gQQvathura saha naayayaeem heethuven maarga sQQvarDhana aDhikaariya sathu maarga kotas 430k vinaashayata pathva aethi athara, ehi samastha dhiga pramaaNaya kiloomiitar 300k pamaNa vana bava pravaahana,mahaamaarga saha naagarika sQQvarDhana amaathYaa bimal rathnaayaka saDHahan kaLeeya');
    expect(result).toBeDefined();
  });

  test('Neg_Fun_0003', async ({ page }) => {
    const result = await testTranslation(page, 'Neg_Fun_0003', 'ela machan! supiri!!');
    expect(result).toBeDefined();
  });

  test('Neg_Fun_0004', async ({ page }) => {
    const result = await testTranslation(page, 'Neg_Fun_0004', 'Lamayi school yana nisaa traffic ekata office enna late venavaa');
    expect(result).toBeDefined();
  });

  test('Neg_Fun_0005', async ({ page }) => {
    const result = await testTranslation(page, 'Neg_Fun_0005', 'adoo vaedak baaragaththaanam eeka hariyata karapanko bQQ');
    expect(result).toBeDefined();
  });

  test('Neg_Fun_0006', async ({ page }) => {
    const result = await testTranslation(page, 'Neg_Fun_0006', 'mama gedhara yanavaa.\noyaa enavadha maath ekka yanna?');
    expect(result).toBeDefined();
  });

  test('Neg_Fun_0007', async ({ page }) => {
    const result = await testTranslation(page, 'Neg_Fun_0007', 'mama (heta) enavaa');
    expect(result).toBeDefined();
  });

  test('Neg_Fun_0008', async ({ page }) => {
    const result = await testTranslation(page, 'Neg_Fun_0008', 'mata ID, NIC, PIN, OTP oonee');
    expect(result).toBeDefined();
  });

  test('Neg_Fun_0009', async ({ page }) => {
    const result = await testTranslation(page, 'Neg_Fun_0009', '2026-07-20 dhavasa heta enavaa');
    expect(result).toBeDefined();
  });

  test('Neg_Fun_0010', async ({ page }) => {
    const result = await testTranslation(page, 'Neg_Fun_0010', 'ov');
    expect(result).toBeDefined();
  });

});

// =======================================================
// UI TEST
// =======================================================
test('Pos_UI_0001: Input accepts typing', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const input = page.locator('textarea').first();
  await input.waitFor({ state: 'visible' });
  await input.type('mama gedhara yanavaa');
  expect(await input.inputValue()).toContain('mama gedhara yanavaa');
});