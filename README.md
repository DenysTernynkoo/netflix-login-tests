# Netflix Login Page - Automated Testing

This repository contains comprehensive automated tests for Netflix login page functionality using Playwright framework.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd netflix-login-tests

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

### Running Tests
```bash
# Run all tests
npm test

# Run tests in headed mode (see browser)
npm run test:headed

# Run tests with UI mode
npm run test:ui

# Run tests in debug mode
npm run test:debug

# Generate and view HTML report
npm run test:report
```

## 📁 Project Structure

```
netflix-login-tests/
├── docs/
│   └── TEST_PLAN.md          # Comprehensive test plan
├── tests/
│   ├── pages/
│   │   └── NetflixLoginPage.js   # Page Object Model
│   ├── data/
│   │   └── test-data.js          # Test data and configuration
│   └── netflix-login.spec.js     # Main test suite
├── playwright.config.js          # Playwright configuration
└── package.json
```

## 🧪 Test Coverage

### Functional Tests
- ✅ Valid login scenarios
- ✅ Invalid login scenarios  
- ✅ Edge cases and boundary testing
- ✅ Security testing (XSS, SQL injection)

### UI/UX Tests
- ✅ Visual elements verification
- ✅ Responsive design testing
- ✅ Accessibility compliance
- ✅ Cross-browser compatibility

### Performance Tests
- ✅ Page load time verification
- ✅ Form submission response time
- ✅ Error message display speed

## 🛠️ Configuration

### Browser Support
- Chrome (Desktop & Mobile)
- Firefox  
- Safari/WebKit
- Edge

### Test Environments
- Multiple viewports (Desktop, Tablet, Mobile)
- Different network conditions
- Various regional settings

## 📊 Test Data

Test data is centralized in `tests/data/test-data.js` including:
- Valid/invalid email formats
- Password edge cases
- Security test payloads
- UI viewport configurations
- Expected error messages

## 🔒 Security Testing

The test suite includes security validations for:
- SQL injection attempts
- Cross-Site Scripting (XSS)
- Input validation
- Path traversal attacks

## 📈 Reporting

Tests generate multiple report formats:
- HTML Report (interactive)
- JSON Report (CI/CD integration)
- JUnit XML (test management tools)

## 🔧 CI/CD Integration

The project is configured for:
- GitHub Actions
- Jenkins
- Azure DevOps
- Other CI/CD platforms

## 📝 Test Documentation

### Detailed Test Cases
Complete test case documentation: [`docs/DETAILED_TEST_CASES.md`](docs/DETAILED_TEST_CASES.md)

**53 detailed test cases** with:
- ✅ Step-by-step execution instructions
- ✅ Expected results for each step
- ✅ Test data specifications
- ✅ Status tracking tables
- ✅ Execution summary dashboard

### Test Plan Overview
High-level test plan: [`docs/TEST_PLAN.md`](docs/TEST_PLAN.md)

Includes:
- Risk assessment
- Success criteria
- Execution strategy
- Environment setup

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/new-tests`)
3. Commit changes (`git commit -am 'Add new test cases'`)
4. Push to branch (`git push origin feature/new-tests`)
5. Create Pull Request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

For issues and questions:
1. Check existing [Issues](../../issues)
2. Create new issue with detailed description
3. Include test logs and screenshots