// Basic connectivity and page access test
const { test, expect } = require('@playwright/test');

test.describe('Netflix Login - Basic Connectivity', () => {
  
  test('Can access Netflix login page', async ({ page }) => {
    console.log('🌐 Testing Netflix login page accessibility...');
    
    try {
      // Navigate to Netflix login page
      await page.goto('https://www.netflix.com/ua-en/login', { 
        waitUntil: 'networkidle',
        timeout: 30000 
      });
      
      // Check if page loaded
      await expect(page).toHaveTitle(/Netflix/i);
      console.log('✅ Page title contains "Netflix"');
      
      // Take screenshot for reference
      await page.screenshot({ 
        path: 'test-results/netflix-login-page.png',
        fullPage: true 
      });
      console.log('📸 Screenshot saved: test-results/netflix-login-page.png');
      
      // Check page URL
      const url = page.url();
      console.log('🔗 Current URL:', url);
      expect(url).toContain('netflix.com');
      expect(url).toContain('login');
      
      // Basic element detection
      const pageContent = await page.content();
      console.log('📄 Page content length:', pageContent.length);
      
      // Look for common login elements (generic selectors)
      const emailField = await page.locator('input[type="email"], input[type="text"]').first();
      const passwordField = await page.locator('input[type="password"]').first();
      const submitButton = await page.locator('button, input[type="submit"]').first();
      
      if (await emailField.isVisible()) {
        console.log('✅ Email/text input field found');
      } else {
        console.log('⚠️ Email/text input field not found');
      }
      
      if (await passwordField.isVisible()) {
        console.log('✅ Password input field found');
      } else {
        console.log('⚠️ Password input field not found');
      }
      
      if (await submitButton.isVisible()) {
        console.log('✅ Submit button found');
      } else {
        console.log('⚠️ Submit button not found');
      }
      
    } catch (error) {
      console.log('❌ Error accessing Netflix login page:', error.message);
      throw error;
    }
  });
  
  test('Inspect Netflix login page structure', async ({ page }) => {
    console.log('🔍 Inspecting Netflix login page structure...');
    
    await page.goto('https://www.netflix.com/ua-en/login', { 
      waitUntil: 'networkidle',
      timeout: 30000 
    });
    
    // Extract all form elements
    const forms = await page.locator('form').all();
    console.log(`📋 Found ${forms.length} form(s) on the page`);
    
    for (let i = 0; i < forms.length; i++) {
      const form = forms[i];
      const action = await form.getAttribute('action');
      const method = await form.getAttribute('method');
      console.log(`Form ${i + 1}: action="${action}", method="${method}"`);
    }
    
    // Extract all input elements
    const inputs = await page.locator('input').all();
    console.log(`🔤 Found ${inputs.length} input field(s)`);
    
    for (let i = 0; i < inputs.length; i++) {
      const input = inputs[i];
      const type = await input.getAttribute('type');
      const name = await input.getAttribute('name');
      const placeholder = await input.getAttribute('placeholder');
      const dataUia = await input.getAttribute('data-uia');
      
      console.log(`Input ${i + 1}: type="${type}", name="${name}", placeholder="${placeholder}", data-uia="${dataUia}"`);
    }
    
    // Extract all buttons
    const buttons = await page.locator('button').all();
    console.log(`🔘 Found ${buttons.length} button(s)`);
    
    for (let i = 0; i < buttons.length; i++) {
      const button = buttons[i];
      const text = await button.textContent();
      const type = await button.getAttribute('type');
      const dataUia = await button.getAttribute('data-uia');
      
      console.log(`Button ${i + 1}: text="${text?.trim()}", type="${type}", data-uia="${dataUia}"`);
    }
    
    // Extract potential error containers
    const errorElements = await page.locator('[class*="error"], [data-uia*="error"]').all();
    console.log(`⚠️ Found ${errorElements.length} potential error container(s)`);
    
    // Log page structure to file
    const pageHTML = await page.content();
    // Don't log full HTML due to size, but we can analyze key parts
    console.log('📁 Page structure analysis complete');
    
    // This test always passes - it's for information gathering
    expect(true).toBe(true);
  });
  
});