Feature: OrangeHRM End-to-End Employee, Claim, and Admin User Lifecycle

  Scenario: Create employees, assign claims, and delete system users from Excel sheets
    Given the user is logged into OrangeHRM as Admin
    When the user creates employees and system users from sheet "Employees" in "orangehrmData.xlsx"
    And the user assigns claims using data from sheet "Claims" in "orangehrmData.xlsx"
    Then the user deletes the created system users in Admin module
