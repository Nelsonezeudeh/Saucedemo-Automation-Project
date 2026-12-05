
Feature: User Authentication

  @smoke @regression
  Scenario: Successful login with valid credentials
    Given I am on the SauceDemo login page
    When I log in with valid credentials
    Then I should see the inventory page

  @regression
  Scenario: Login with invalid credentials
    Given I am on the SauceDemo login page
    When I log in with invalid credentials
    Then I should see a login error message
