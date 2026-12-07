const report = require('multiple-cucumber-html-reporter');

report.generate({
  jsonDir: 'reports',
  reportPath: 'reports/html-report',
  reportName: 'SauceDemo Automation Report',
  pageTitle: 'SauceDemo Test Execution',
  displayDuration: true,
  metadata: {
    browser: {
      name: 'chromium',
      version: 'playwright'
    },
    device: 'Local Machine',
    platform: {
      name: 'Windows',
      version: '10'
    }
  }
});
