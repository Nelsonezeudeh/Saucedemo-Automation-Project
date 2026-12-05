Feature: Product Inventory

  Background:
    Given I am logged in as a standard user

  @smoke @regression
  Scenario: Display all products
    Then I should see 6 products

  @regression
  Scenario: Sort products by price low to high
    When I sort products by price low to high
    Then products should be displayed in ascending price order

  @regression
  Scenario: Sort products by name Z to A
    When I sort products by name Z to A
    Then products should be displayed in descending name order

  @regression
  Scenario: Open product details
    When I open the Sauce Labs Backpack product
    Then I should see the Sauce Labs Backpack details

  @regression
  Scenario: Add and remove a product
    When I add the Sauce Labs Backpack to the cart
    Then the cart should show 1 item
    When I remove the Sauce Labs Backpack from the cart
    Then the cart should be empty