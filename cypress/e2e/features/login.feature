Feature: OrangeHRM Authentication

  Scenario: Successful login with valid Admin credentials
    Given the user is on the OrangeHRM login page
    When the user logs in with valid Admin credentials
    Then the user should be redirected to the Dashboard page

  Scenario: Failed login with invalid credentials
    Given the user is on the OrangeHRM login page
    When the user logs in with invalid Admin credentials
    Then an error message "Invalid credentials" should be displayed
