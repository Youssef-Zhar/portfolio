import assert from 'node:assert/strict';
import puppeteer from 'puppeteer';

const browser = await puppeteer.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});

try {
  const page = await browser.newPage();
  const pageErrors = [];
  page.setDefaultTimeout(15000);
  page.on('pageerror', (error) => pageErrors.push(error.message));

  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewport(viewport);
    await page.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#projects');
    await page.waitForSelector('#contact form');

    const home = await page.evaluate(() => ({
      has3DSection: Boolean(document.querySelector('#creative')),
      hasContactForm: Boolean(document.querySelector('#contact form')),
      hasProjects: Boolean(document.querySelector('#projects')),
      horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth + 1,
      text: document.body.innerText,
    }));

    assert.equal(home.has3DSection, false, 'The removed 3D section must not render');
    assert.equal(home.hasContactForm, true, 'Contact form should render');
    assert.equal(home.hasProjects, true, 'Projects section should render');
    assert.equal(home.horizontalOverflow, false, 'Page should not overflow horizontally');
    assert.equal(home.text.includes('Interactivité 3D'), false, 'Removed 3D copy must not remain');
  }

  await page.evaluateOnNewDocument(() => {
    const originalFetch = window.fetch.bind(window);
    window.fetch = (input, init) => {
      if (typeof input === 'string' && input === '/api/contact') {
        return Promise.resolve(new Response(JSON.stringify({ success: true }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }));
      }
      return originalFetch(input, init);
    };
  });

  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#contact form');
  await page.type('input[name="name"]', 'Test User');
  await page.type('input[name="email"]', 'test@example.com');
  await page.type('input[name="subject"]', 'Browser smoke test');
  await page.type('textarea[name="message"]', 'This is a test message for the contact form.');
  const formIsValid = await page.$eval('#contact form', (form) => form.checkValidity());
  assert.equal(formIsValid, true, 'Contact form fields should pass browser validation');
  const apiResponse = page.waitForResponse((response) => response.url().endsWith('/api/contact'), { timeout: 15000 });
  await page.click('#contact form button[type="submit"]');
  const response = await apiResponse;
  assert.equal(response.status(), 200, 'Contact API mock should accept the form request');
  await page.waitForFunction(() => document.body.innerText.includes('Demande prise en charge'), { timeout: 10000 });

  await page.setViewport({ width: 1440, height: 1000 });
  await page.goto('http://127.0.0.1:4173/cv', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#resume-container');

  const cvText = await page.$eval('#resume-container', (element) => element.innerText);
  assert.ok(cvText.includes('15,69/20'), 'CV should display the verified final average');
  assert.ok(cvText.includes('DTS Développement Digital'), 'CV should display the diploma title');

  await page.emulateMediaType('print');
  const pdf = await page.pdf({
    path: 'public/CV_Youssef_Zhar.pdf',
    format: 'A4',
    printBackground: true,
    waitForFonts: false,
    timeout: 15000,
    margin: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
  });
  assert.ok(pdf.length > 5000, 'CV should render to a non-empty A4 PDF');

  assert.deepEqual(pageErrors, [], 'Browser should not report uncaught page errors');
  console.log('Browser smoke tests passed: desktop, mobile, contact success flow, removed 3D section, CV and print PDF.');
} finally {
  await browser.close();
}
