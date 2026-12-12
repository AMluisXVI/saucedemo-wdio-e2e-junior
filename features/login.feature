@login
Feature: Login
  As a SauceDemo customer
  I want to log in with my username and password
  So that I can see the products of the store

  Background:
    Given I am on the login page

  @smoke
  Scenario: A standard user logs in
    When I log in as "standard_user" with password "secret_sauce"
    Then I should be on the products page

  Scenario Outline: Login is rejected for "<case>"
    When I log in as "<username>" with password "<password>"
    Then I should see the login error "<message>"
    And I should stay on the login page

    Examples:
      | case             | username        | password     | message                                                                   |
      | locked out user  | locked_out_user | secret_sauce | Epic sadface: Sorry, this user has been locked out.                       |
      | wrong password   | standard_user   | wrong_pass   | Epic sadface: Username and password do not match any user in this service |
      | empty username   |                 | secret_sauce | Epic sadface: Username is required                                        |
      | empty password   | standard_user   |              | Epic sadface: Password is required                                        |
