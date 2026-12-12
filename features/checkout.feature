@checkout
Feature: Checkout
  As a logged in customer
  I want to buy a product
  So that I receive my order

  Background:
    Given I am logged in as "standard_user"

  Scenario: Adding a product updates the cart badge
    When I add "Sauce Labs Backpack" to the cart
    Then the cart badge should show "1"

  Scenario: The cart shows the added product and its price
    Given I have "Sauce Labs Backpack" in the cart
    When I open the cart
    Then the cart should contain only "Sauce Labs Backpack" with price "$29.99"

  Scenario: The order overview shows the item total
    Given I am on the checkout form with "Sauce Labs Backpack" in the cart
    When I fill in first name "John", last name "Doe" and postal code "12345"
    Then the order overview should show "Sauce Labs Backpack" with "Item total: $29.99"

  @smoke
  Scenario: A customer finishes the order
    Given I am on the order overview with "Sauce Labs Backpack"
    When I finish the order
    Then I should see the message "Thank you for your order!"
    And the cart should be empty

  Scenario Outline: Checkout form shows an error when "<field>" is missing
    Given I am on the checkout form with "Sauce Labs Backpack" in the cart
    When I fill in first name "<first>", last name "<last>" and postal code "<zip>"
    Then I should see the checkout error "<message>"

    Examples:
      | field       | first | last | zip   | message                        |
      | first name  |       | Doe  | 12345 | Error: First Name is required  |
      | last name   | John  |      | 12345 | Error: Last Name is required   |
      | postal code | John  | Doe  |       | Error: Postal Code is required |
