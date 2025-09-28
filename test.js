const { chromium } = require('playwright');

(async () => {
  // Launch the browser in headed mode (visible browser)
  const browser = await chromium.launch({ headless: false });
  
  // Create a new page
  const page = await browser.newPage();
  
  // Navigate to a URL
  await page.goto('https://example.com');                      
  
  // Take a screenshot
  await page.screenshot({ path: 'example.png' });
  
  // Close the browser
  await browser.close();
})();
