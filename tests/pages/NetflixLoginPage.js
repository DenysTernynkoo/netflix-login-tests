/**
 * Netflix Login Page Object Model
 * Handles all interactions with Netflix login page elements
 */

class NetflixLoginPage {
    constructor(page) {
        this.page = page;
        
        // Main form elements
        this.emailInput = page.locator('input[name="userLoginId"]');
        this.passwordInput = page.locator('input[name="password"]');
        this.signInButton = page.locator('button[data-uia="login-submit-button"]');
        this.rememberMeCheckbox = page.locator('input[name="rememberMe"]');
        
        // Links and navigation
        this.needHelpLink = page.locator('a:has-text("Need help?")');
        this.signUpLink = page.locator('a:has-text("Sign up now")');
        this.netflixLogo = page.locator('a[data-uia="netflix-header-brand"]');
        
        // Error messages
        this.emailErrorMessage = page.locator('[data-uia="login-field+error"]').first();
        this.passwordErrorMessage = page.locator('[data-uia="password-field+error"]');
        this.generalErrorMessage = page.locator('[data-uia="error-message-container"]');
        
        // Loading states
        this.loadingSpinner = page.locator('[data-uia="spinner"]');
        
        // Form container
        this.loginForm = page.locator('form[data-uia="login-form"]');
    }

    /**
     * Navigate to Netflix login page
     * @param {string} region - Region code (e.g., 'ua-en', 'us', 'uk')
     */
    async goto(region = 'ua-en') {
        await this.page.goto(`/${region}/login`);
        await this.waitForPageLoad();
    }

    /**
     * Wait for page to fully load
     */
    async waitForPageLoad() {
        await this.page.waitForLoadState('networkidle');
        await this.emailInput.isVisible();
    }

    /**
     * Fill email field
     * @param {string} email 
     */
    async fillEmail(email) {
        await this.emailInput.clear();
        await this.emailInput.fill(email);
    }

    /**
     * Fill password field
     * @param {string} password 
     */
    async fillPassword(password) {
        await this.passwordInput.clear();
        await this.passwordInput.fill(password);
    }

    /**
     * Click sign in button
     */
    async clickSignIn() {
        await this.signInButton.click();
    }

    /**
     * Toggle remember me checkbox
     * @param {boolean} check - true to check, false to uncheck
     */
    async toggleRememberMe(check = true) {
        const isChecked = await this.rememberMeCheckbox.isChecked();
        if (check && !isChecked) {
            await this.rememberMeCheckbox.check();
        } else if (!check && isChecked) {
            await this.rememberMeCheckbox.uncheck();
        }
    }

    /**
     * Complete login process
     * @param {string} email 
     * @param {string} password 
     * @param {boolean} rememberMe 
     */
    async login(email, password, rememberMe = false) {
        await this.fillEmail(email);
        await this.fillPassword(password);
        
        if (rememberMe) {
            await this.toggleRememberMe(true);
        }
        
        await this.clickSignIn();
    }

    /**
     * Wait for error message to appear
     * @param {number} timeout 
     */
    async waitForErrorMessage(timeout = 5000) {
        await this.page.waitForSelector('[data-uia="error-message-container"], [data-uia="login-field+error"], [data-uia="password-field+error"]', 
            { timeout });
    }

    /**
     * Get error message text
     * @returns {Promise<string>}
     */
    async getErrorMessage() {
        // Check for general error first
        if (await this.generalErrorMessage.isVisible()) {
            return await this.generalErrorMessage.textContent();
        }
        
        // Check for email error
        if (await this.emailErrorMessage.isVisible()) {
            return await this.emailErrorMessage.textContent();
        }
        
        // Check for password error
        if (await this.passwordErrorMessage.isVisible()) {
            return await this.passwordErrorMessage.textContent();
        }
        
        return '';
    }

    /**
     * Check if user is successfully logged in
     * @returns {Promise<boolean>}
     */
    async isLoggedIn() {
        try {
            await this.page.waitForURL(/.*browse/, { timeout: 10000 });
            return true;
        } catch {
            return false;
        }
    }

    /**
     * Click need help link
     */
    async clickNeedHelp() {
        await this.needHelpLink.click();
    }

    /**
     * Click sign up link
     */
    async clickSignUp() {
        await this.signUpLink.click();
    }

    /**
     * Get current page title
     * @returns {Promise<string>}
     */
    async getPageTitle() {
        return await this.page.title();
    }

    /**
     * Check if loading spinner is visible
     * @returns {Promise<boolean>}
     */
    async isLoading() {
        try {
            return await this.loadingSpinner.isVisible();
        } catch {
            return false;
        }
    }

    /**
     * Wait for loading to complete
     */
    async waitForLoadingComplete() {
        try {
            await this.loadingSpinner.waitFor({ state: 'hidden', timeout: 10000 });
        } catch {
            // Loading spinner might not appear for fast responses
        }
    }

    /**
     * Take screenshot for debugging
     * @param {string} name 
     */
    async takeScreenshot(name) {
        await this.page.screenshot({ 
            path: `test-results/screenshots/${name}-${Date.now()}.png`,
            fullPage: true 
        });
    }

    /**
     * Get input field values (for testing purposes)
     * @returns {Promise<Object>}
     */
    async getFormValues() {
        return {
            email: await this.emailInput.inputValue(),
            password: await this.passwordInput.inputValue(),
            rememberMe: await this.rememberMeCheckbox.isChecked()
        };
    }

    /**
     * Clear all form fields
     */
    async clearForm() {
        await this.emailInput.clear();
        await this.passwordInput.clear();
        
        if (await this.rememberMeCheckbox.isChecked()) {
            await this.rememberMeCheckbox.uncheck();
        }
    }

    /**
     * Check if form is valid (no errors visible)
     * @returns {Promise<boolean>}
     */
    async isFormValid() {
        const emailError = await this.emailErrorMessage.isVisible();
        const passwordError = await this.passwordErrorMessage.isVisible();
        const generalError = await this.generalErrorMessage.isVisible();
        
        return !emailError && !passwordError && !generalError;
    }
}

module.exports = NetflixLoginPage;