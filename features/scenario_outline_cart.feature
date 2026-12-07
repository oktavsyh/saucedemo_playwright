Feature: Scenario Outline Cart

  Scenario Outline: Add product using scenario outline
    Given user is on login page
    When user login with valid credentials
    And user adds "<product>" to cart
    Then product "<product>" should be visible in cart

    Examples:
      | product |
      | Sauce Labs Backpack |
      | Sauce Labs Fleece Jacket |