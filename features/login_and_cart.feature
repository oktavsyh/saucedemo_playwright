Feature: Login and Add Product to Cart

  Scenario: Add Sauce Labs Backpack to cart
    Given user is on login page
    When user login with valid credentials
    And user adds "Sauce Labs Backpack" to cart
    Then product "Sauce Labs Backpack" should be visible in cart