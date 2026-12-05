Feature: Customer Checkout

  Background:
    Given I am logged in as a standard user
    And I have added the Sauce Labs Backpack to my cart

  @smoke @regression
  Scenario: Complete a successful purchase
    When I proceed to checkout
    And I enter valid customer information
    And I continue to the order overview
    Then I should see the Sauce Labs Backpack in my order
    When I finish the purchase
    Then I should see the order confirmation

  @regression
  Scenario: Checkout requires customer information
    When I proceed to checkout
    And I continue to the order overview
    Then I should see a checkout error message