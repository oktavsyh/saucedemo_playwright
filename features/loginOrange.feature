Feature: Login Orange

  Scenario: Login and go to Admin Menu
    Given user is on login orange page and login with valid credentials
    And user click Admin Menu
    Then user search for username