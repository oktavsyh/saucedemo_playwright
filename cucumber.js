module.exports = {
  default: {
    require: ['step-definitions/*.js', 'support/*.js'],
    paths: ['features/*.feature'],
    format: [
      'progress',
      'json:reports/cucumber-report.json'
    ]
  }
};
