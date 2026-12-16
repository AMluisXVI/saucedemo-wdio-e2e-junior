@checkout
Feature: Checkout
  As a logged in customer
  I want to buy a product
  So that I receive my order

  Background:
    Given I am logged in

  Scenario: Adding a product updates the cart badge
    When I add the product to the cart
    Then the cart badge should show "1"

  Scenario: The cart shows the added product and its price
    Given I have the product in the cart
    When I open the cart
    Then the cart should contain only that product with its price

  Scenario: The order overview shows the item total
    Given I am on the checkout form
    When I fill in all the customer details
    Then the order overview should show the product and the item total

  @smoke
  Scenario: A customer finishes the order
    Given I am on the order overview
    When I finish the order
    Then I should see the message "Thank you for your order!"
    And the cart should be empty

  Scenario Outline: Checkout form shows an error when "<field>" is missing
    Given I am on the checkout form
    When I fill in the customer details without "<field>"
    Then I should see the checkout error "<message>"

    Examples:
      | field      | message                        |
      | firstName  | Error: First Name is required  |
      | lastName   | Error: Last Name is required   |
      | postalCode | Error: Postal Code is required |
