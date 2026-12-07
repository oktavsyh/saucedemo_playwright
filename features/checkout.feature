Feature: Checkout Flow

  Scenario: Complete checkout process
    Given user is on login page
    When user login with valid credentials
    And user adds "Sauce Labs Backpack" to cart
    And user proceeds to checkout
    And user completes checkout information
    Then checkout should be completed successfully