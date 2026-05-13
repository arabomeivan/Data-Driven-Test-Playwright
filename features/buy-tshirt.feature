@ui @purchase

Feature: Buy T-shirt
  As a logged-in user
  I want to purchase a T-shirt from the Sauce Labs Sample Application
  So that I can validate the complete end-to-end checkout flow

  Background:
    Given I navigate to the Sauce Labs Sample Application in incognito mode
    When I enter valid credentials to log in
    Then I should be redirected to the products page

  @smoke @happy-path
  Scenario: Successfully purchase a Sauce Labs T-shirt
    # Product selection
    When I select the "Sauce Labs Bolt T-Shirt" by clicking its name
    Then the T-shirt details page should be displayed
    And the product name should be "Sauce Labs Bolt T-Shirt"

    # Add to cart
    When I click the "Add to Cart" button
    Then the T-shirt should be added to the cart
    And the cart badge should show "1" item

    # Navigate to cart
    When I navigate to the cart
    Then the cart page should be displayed
    And the cart should contain "Sauce Labs Bolt T-Shirt" with the correct details

    # Checkout
    When I click the "Checkout" button
    Then the checkout information page should be displayed

    When I enter the checkout information
      | firstName | lastName | postalCode |
      | Jane      | Doe      | SW1A 1AA   |
    And I click the "Continue" button
    Then the order summary page should be displayed
    And the order summary should include "Sauce Labs Bolt T-Shirt"
    And the total amount should be calculated correctly

    When I click the "Finish" button
    Then the order confirmation page should be displayed
    And I should see a successful purchase confirmation

    # Logout
    When I logout from the application
    Then I should be redirected to the login page

  @cross-browser
  Scenario Outline: Purchase T-shirt with different accepted usernames
    Given I am logged in as "<username>"
    When I add "Sauce Labs Bolt T-Shirt" to the cart
    And I complete the checkout with first name "Test" last name "User" and postal code "EC1A 1BB"
    Then the order confirmation page should be displayed

    Examples:
      | username                |
      | standard_user           |
      | problem_user            |
      | performance_glitch_user |
