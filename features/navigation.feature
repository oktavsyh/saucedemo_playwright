Feature: Navigation Menu

  Scenario: Navigate to About page
    Given user is on login page
    When user login with valid credentials
    And user navigates to About page
    Then user should be redirected to Sauce Labs website