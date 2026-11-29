Feature: OrangeHRM PIM Employee Creation

  Scenario: Add multiple new employees using data from CSV file
    Given the user is logged into OrangeHRM as Admin
    When the user creates employees using data from "employees.csv"
    Then all employees from "employees.csv" should be saved successfully
