/**
 * Test data for Netflix login tests
 */

const TestData = {
    // Valid test credentials (replace with actual test accounts)
    validCredentials: {
        email: 'test@example.com',
        password: 'TestPassword123'
    },

    // Invalid email formats
    invalidEmails: [
        '',                          // Empty
        'invalid',                   // No @ symbol
        'invalid@',                  // No domain
        '@domain.com',              // No username
        'invalid@.com',             // No domain name
        'invalid@domain',           // No TLD
        'invalid..test@domain.com', // Double dots
        'invalid@domain..com',      // Double dots in domain
        'a'.repeat(321) + '@domain.com', // Too long (>320 chars)
        'test@' + 'a'.repeat(256) + '.com', // Domain too long
    ],

    // Valid email formats (edge cases)
    validEmails: [
        'test@domain.com',
        'test.email@domain.com',
        'test+tag@domain.com',
        'test_underscore@domain.com',
        'test-hyphen@domain.com',
        'test123@domain.com',
        '123test@domain.com',
        'a@b.co',                   // Minimal valid email
        'test@sub.domain.com',      // Subdomain
        'test@domain-name.com',     // Hyphen in domain
    ],

    // Invalid passwords
    invalidPasswords: [
        '',                         // Empty
        '123',                      // Too short (< 4 chars)
        'a'.repeat(61),            // Too long (> 60 chars)
    ],

    // Valid passwords (edge cases)
    validPasswords: [
        '1234',                     // Minimum length (4 chars)
        'a'.repeat(60),            // Maximum length (60 chars)
        'Test123!@#',              // Mixed case with special chars
        'простий123',              // Unicode characters
        'パスワード123',            // Japanese characters
        '🔒secure123',              // Emoji (if supported)
    ],

    // Security test payloads
    securityPayloads: {
        sqlInjection: [
            "' OR '1'='1",
            "'; DROP TABLE users; --",
            "' UNION SELECT * FROM users --",
            "admin'--",
            "admin'/*",
        ],
        xss: [
            '<script>alert("xss")</script>',
            'javascript:alert("xss")',
            '<img src=x onerror=alert("xss")>',
            '"><script>alert("xss")</script>',
            "'; alert('xss'); //",
        ],
        pathTraversal: [
            '../../../etc/passwd',
            '..\\..\\..\\windows\\system32\\config\\sam',
            '%2e%2e%2f%2e%2e%2f%2e%2e%2f',
        ]
    },

    // Error messages (expected)
    expectedErrors: {
        emptyEmail: 'Please enter a valid email or phone number.',
        emptyPassword: 'Your password must contain between 4 and 60 characters.',
        invalidEmail: 'Please enter a valid email.',
        wrongPassword: 'Incorrect password',
        accountNotFound: "Sorry, we can't find an account with this email address. Please try again or create a new account.",
        tooManyAttempts: 'Too many failed login attempts. Please try again later.',
        accountBlocked: 'This account has been suspended.'
    },

    // UI test data
    viewports: [
        { name: 'Desktop Large', width: 1920, height: 1080 },
        { name: 'Desktop Medium', width: 1366, height: 768 },
        { name: 'Tablet Portrait', width: 768, height: 1024 },
        { name: 'Tablet Landscape', width: 1024, height: 768 },
        { name: 'Mobile Large', width: 414, height: 896 },
        { name: 'Mobile Medium', width: 375, height: 667 },
        { name: 'Mobile Small', width: 320, height: 568 },
    ],

    // Regional settings
    regions: [
        'ua-en',    // Ukraine English
        'us',       // United States
        'uk',       // United Kingdom
        'ca',       // Canada
        'au',       // Australia
        'de',       // Germany
        'fr',       // France
        'es',       // Spain
        'it',       // Italy
        'jp',       // Japan
        'br',       // Brazil
    ],

    // Performance benchmarks
    performance: {
        pageLoadTime: 3000,         // 3 seconds
        loginResponseTime: 2000,    // 2 seconds
        errorMessageTime: 1000,     // 1 second
    },

    // Accessibility requirements
    accessibility: {
        minContrastRatio: 4.5,
        focusIndicatorMinWidth: 2,
        tapTargetMinSize: 44,       // 44x44 pixels minimum
    }
};

module.exports = TestData;