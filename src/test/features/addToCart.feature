Feature: Add products to cart

  Background:
    Given User navigates to the application
    And User click on the login link

  @add
  Scenario Outline: Authenticated Users - Add to cart
    And User enter the username as "<username>"
    And User enter the password as "<password>"
    And User click on the login button
    Given user search for a "<book>"
    When user add the book to the cart
    Then the cart badge should get updated

    Examples:
      | username | password  | book            |
      | ortoni   | pass1234$ | Roomies         |
      | ortonikc | pass1234  | The Simple Wild |

  @fail
  Scenario: UnAuthenticated User - Add to cart
    Given user search for a "All of Us with Wings"
    When user add the book to the cart
    Then the cart badge should get updated
