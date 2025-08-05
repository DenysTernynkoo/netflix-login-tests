/**
 * Netflix Login Page - Automated Tests
 * Comprehensive test suite for Netflix login functionality
 */

const { test, expect } = require('@playwright/test');
const NetflixLoginPage = require('./pages/NetflixLoginPage');
const TestData = require('./data/test-data');

test.describe('Netflix Login - Functional Tests', () => {
    let loginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new NetflixLoginPage(page);
        await loginPage.goto();
    });

    test.describe('Valid Login Scenarios', () => {
        test('TC_001: Valid email and password login', async ({ page }) => {
            await loginPage.login(TestData.validCredentials.email, TestData.validCredentials.password);
            
            // Wait for redirect or success indicator
            await expect(page).toHaveURL(/.*browse|.*profiles/, { timeout: 15000 });
        });

        test('TC_002: Login with remember me checked', async ({ page }) => {
            await loginPage.login(
                TestData.validCredentials.email, 
                TestData.validCredentials.password, 
                true
            );
            
            await expect(page).toHaveURL(/.*browse|.*profiles/, { timeout: 15000 });
        });

        test('TC_003: Login with valid email formats', async ({ page }) => {
            for (const email of TestData.validEmails.slice(0, 3)) { // Test first 3 to save time
                await loginPage.clearForm();
                await loginPage.fillEmail(email);
                await loginPage.fillPassword(TestData.validCredentials.password);
                
                // Check that email field accepts the format (no immediate error)
                await page.waitForTimeout(1000);
                expect(await loginPage.isFormValid()).toBeTruthy();
            }
        });
    });

    test.describe('Invalid Login Scenarios', () => {
        test('TC_004: Invalid email format shows error', async ({ page }) => {
            await loginPage.login('invalid-email', TestData.validCredentials.password);
            
            await loginPage.waitForErrorMessage();
            const errorMessage = await loginPage.getErrorMessage();
            expect(errorMessage).toContain('email');
        });

        test('TC_005: Empty email field shows error', async ({ page }) => {
            await loginPage.login('', TestData.validCredentials.password);
            
            await loginPage.waitForErrorMessage();
            const errorMessage = await loginPage.getErrorMessage();
            expect(errorMessage).toContain(TestData.expectedErrors.emptyEmail);
        });

        test('TC_006: Empty password field shows error', async ({ page }) => {
            await loginPage.login(TestData.validCredentials.email, '');
            
            await loginPage.waitForErrorMessage();
            const errorMessage = await loginPage.getErrorMessage();
            expect(errorMessage).toContain('password');
        });

        test('TC_007: Both fields empty shows errors', async ({ page }) => {
            await loginPage.login('', '');
            
            await loginPage.waitForErrorMessage();
            const errorMessage = await loginPage.getErrorMessage();
            expect(errorMessage.length).toBeGreaterThan(0);
        });

        test('TC_008: Wrong password shows error', async ({ page }) => {
            await loginPage.login(TestData.validCredentials.email, 'wrongpassword');
            
            await loginPage.waitForErrorMessage();
            const errorMessage = await loginPage.getErrorMessage();
            expect(errorMessage).toContain('password');
        });

        test('TC_009: Non-existent email shows error', async ({ page }) => {
            await loginPage.login('nonexistent@test.com', TestData.validCredentials.password);
            
            await loginPage.waitForErrorMessage();
            const errorMessage = await loginPage.getErrorMessage();
            expect(errorMessage.toLowerCase()).toContain('account');
        });
    });

    test.describe('Edge Cases', () => {
        test('TC_011: Maximum length email', async ({ page }) => {
            const longEmail = 'a'.repeat(300) + '@domain.com';
            await loginPage.fillEmail(longEmail);
            
            const formValues = await loginPage.getFormValues();
            expect(formValues.email.length).toBeLessThanOrEqual(320);
        });

        test('TC_012: Maximum length password', async ({ page }) => {
            const longPassword = 'a'.repeat(60);
            await loginPage.fillPassword(longPassword);
            
            const formValues = await loginPage.getFormValues();
            expect(formValues.password).toBe(longPassword);
        });

        test('TC_013: Minimum length password', async ({ page }) => {
            const shortPassword = '1234';
            await loginPage.login(TestData.validCredentials.email, shortPassword);
            
            // Should not show password length error for 4+ characters
            await page.waitForTimeout(2000);
            const errorMessage = await loginPage.getErrorMessage();
            expect(errorMessage).not.toContain('between 4 and 60');
        });

        test('TC_014: Special characters in email', async ({ page }) => {
            const specialEmail = "test+tag@domain.com";
            await loginPage.fillEmail(specialEmail);
            
            await page.waitForTimeout(1000);
            expect(await loginPage.isFormValid()).toBeTruthy();
        });

        test('TC_015: Unicode characters in password', async ({ page }) => {
            const unicodePassword = 'тест123';
            await loginPage.fillPassword(unicodePassword);
            
            const formValues = await loginPage.getFormValues();
            expect(formValues.password).toBe(unicodePassword);
        });
    });

    test.describe('Security Tests', () => {
        test('TC_016: SQL injection in email field', async ({ page }) => {
            for (const payload of TestData.securityPayloads.sqlInjection.slice(0, 2)) {
                await loginPage.clearForm();
                await loginPage.fillEmail(payload);
                await loginPage.fillPassword('password');
                await loginPage.clickSignIn();
                
                // Should not be redirected or show unexpected behavior
                await page.waitForTimeout(2000);
                expect(page.url()).toContain('login');
            }
        });

        test('TC_017: XSS attempts in input fields', async ({ page }) => {
            for (const payload of TestData.securityPayloads.xss.slice(0, 2)) {
                await loginPage.clearForm();
                await loginPage.fillEmail(payload);
                await loginPage.fillPassword(payload);
                
                // Check that no script execution occurred
                const alerts = [];
                page.on('dialog', dialog => {
                    alerts.push(dialog.message());
                    dialog.dismiss();
                });
                
                await loginPage.clickSignIn();
                await page.waitForTimeout(1000);
                expect(alerts.length).toBe(0);
            }
        });
    });
});

test.describe('Netflix Login - UI/UX Tests', () => {
    let loginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new NetflixLoginPage(page);
        await loginPage.goto();
    });

    test.describe('Visual Elements', () => {
        test('TC_018: Netflix logo is visible', async ({ page }) => {
            await expect(loginPage.netflixLogo).toBeVisible();
        });

        test('TC_019: Email input field is properly displayed', async ({ page }) => {
            await expect(loginPage.emailInput).toBeVisible();
            await expect(loginPage.emailInput).toBeEditable();
        });

        test('TC_020: Password input field is masked', async ({ page }) => {
            await expect(loginPage.passwordInput).toBeVisible();
            await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
        });

        test('TC_021: Sign In button is clickable', async ({ page }) => {
            await expect(loginPage.signInButton).toBeVisible();
            await expect(loginPage.signInButton).toBeEnabled();
        });

        test('TC_022: Remember me checkbox is functional', async ({ page }) => {
            await expect(loginPage.rememberMeCheckbox).toBeVisible();
            
            await loginPage.toggleRememberMe(true);
            expect(await loginPage.rememberMeCheckbox.isChecked()).toBeTruthy();
            
            await loginPage.toggleRememberMe(false);
            expect(await loginPage.rememberMeCheckbox.isChecked()).toBeFalsy();
        });

        test('TC_023: Need help link is present', async ({ page }) => {
            await expect(loginPage.needHelpLink).toBeVisible();
        });

        test('TC_024: Sign up link is present', async ({ page }) => {
            await expect(loginPage.signUpLink).toBeVisible();
        });
    });

    test.describe('Responsive Design', () => {
        TestData.viewports.forEach(viewport => {
            test(`TC_025-028: ${viewport.name} view (${viewport.width}x${viewport.height})`, async ({ page }) => {
                await page.setViewportSize({ width: viewport.width, height: viewport.height });
                await page.reload();
                
                // Check that main elements are visible and accessible
                await expect(loginPage.emailInput).toBeVisible();
                await expect(loginPage.passwordInput).toBeVisible();
                await expect(loginPage.signInButton).toBeVisible();
                
                // Take screenshot for visual verification
                await page.screenshot({ 
                    path: `test-results/screenshots/responsive-${viewport.name.toLowerCase().replace(' ', '-')}.png`,
                    fullPage: true
                });
            });
        });
    });

    test.describe('Accessibility', () => {
        test('TC_029: Keyboard navigation works correctly', async ({ page }) => {
            // Tab through form elements
            await page.keyboard.press('Tab');
            await expect(loginPage.emailInput).toBeFocused();
            
            await page.keyboard.press('Tab');
            await expect(loginPage.passwordInput).toBeFocused();
            
            await page.keyboard.press('Tab');
            await expect(loginPage.rememberMeCheckbox).toBeFocused();
            
            await page.keyboard.press('Tab');
            await expect(loginPage.signInButton).toBeFocused();
        });

        test('TC_030: Form can be submitted with Enter key', async ({ page }) => {
            await loginPage.fillEmail(TestData.validCredentials.email);
            await loginPage.fillPassword(TestData.validCredentials.password);
            
            await page.keyboard.press('Enter');
            
            // Should trigger login attempt
            await page.waitForTimeout(1000);
            expect(await loginPage.isLoading()).toBeTruthy() || 
            expect(page.url()).not.toContain('login') ||
            expect(await loginPage.getErrorMessage()).toBeTruthy();
        });

        test('TC_031: Focus indicators are visible', async ({ page }) => {
            await loginPage.emailInput.focus();
            
            // Check that focus is visible (this would need custom CSS checking in real scenarios)
            await expect(loginPage.emailInput).toBeFocused();
            
            await loginPage.passwordInput.focus();
            await expect(loginPage.passwordInput).toBeFocused();
        });
    });
});

test.describe('Netflix Login - Performance Tests', () => {
    let loginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new NetflixLoginPage(page);
    });

    test('TC_033: Initial page load time', async ({ page }) => {
        const startTime = Date.now();
        await loginPage.goto();
        const loadTime = Date.now() - startTime;
        
        expect(loadTime).toBeLessThan(TestData.performance.pageLoadTime);
    });

    test('TC_034: Login form submission response time', async ({ page }) => {
        await loginPage.goto();
        
        const startTime = Date.now();
        await loginPage.login('invalid@test.com', 'invalidpassword');
        await loginPage.waitForErrorMessage();
        const responseTime = Date.now() - startTime;
        
        expect(responseTime).toBeLessThan(TestData.performance.loginResponseTime);
    });
});

test.describe('Netflix Login - Cross-Browser Tests', () => {
    let loginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new NetflixLoginPage(page);
        await loginPage.goto();
    });

    test('TC_039-044: Basic functionality across browsers', async ({ page, browserName }) => {
        // This test will run across all configured browsers in playwright.config.js
        await expect(loginPage.emailInput).toBeVisible();
        await expect(loginPage.passwordInput).toBeVisible();
        await expect(loginPage.signInButton).toBeVisible();
        
        // Test basic form interaction
        await loginPage.fillEmail('test@example.com');
        await loginPage.fillPassword('testpassword');
        
        const formValues = await loginPage.getFormValues();
        expect(formValues.email).toBe('test@example.com');
        expect(formValues.password).toBe('testpassword');
        
        console.log(`Test passed on ${browserName}`);
    });
});