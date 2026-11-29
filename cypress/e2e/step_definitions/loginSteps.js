import { Given, When, Then, attach } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../../pages/LoginPage";
import DashboardPage from "../../pages/DashboardPage";

// Helper to log simultaneously to Cucumber HTML Report, Cypress Runner, and CI Terminal
const logStepAction = (message) => {
    attach(message, "text/plain");
    cy.log(message);
    cy.task("log", `[AUTH-STEP] ${message}`, { log: false });
};

Given("the user is on the OrangeHRM login page", () => {
    logStepAction("Navigating to OrangeHRM login page");
    LoginPage.visit();
});

When("the user logs in with valid Admin credentials", () => {
    const adminUsername = Cypress.env("adminUsername") || "Admin";
    const adminPassword = Cypress.env("adminPassword") || "admin123";

    logStepAction(`Attempting valid login | Username: ${adminUsername} | Password: ********`);
    LoginPage.login(adminUsername, adminPassword);
});

When("the user logs in with invalid Admin credentials", () => {
    const adminUsername = Cypress.env("adminUsername") || "Admin";
    const invalidPassword = Cypress.env("invalidPassword") || "WrongPass@123";

    logStepAction(`Attempting invalid login | Username: ${adminUsername} | Password: ${invalidPassword}`);
    LoginPage.login(adminUsername, invalidPassword);
});

Then("the user should be redirected to the Dashboard page", () => {
    logStepAction("Verifying redirection to Dashboard page");
    DashboardPage.verifyDashboardLoaded();
    logStepAction("Dashboard loaded successfully");
});

Then("an error message {string} should be displayed", (expectedMsg) => {
    logStepAction(`Verifying error banner displays: "${expectedMsg}"`);
    LoginPage.elements.errorMessage()
        .should("be.visible")
        .and("contain.text", expectedMsg);
    logStepAction(`Confirmed error message: "${expectedMsg}"`);
});
