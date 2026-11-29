import { Given } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../../pages/LoginPage";
import DashboardPage from "../../pages/DashboardPage";

Given("the user is logged into OrangeHRM as Admin", () => {

    const user = Cypress.env("adminUsername") || "Admin";
    const pass = Cypress.env("adminPassword") || "admin123";

    cy.logAction("COMMON-AUTH", `Navigating to OrangeHRM and logging in as ${user}`);
    LoginPage.visit();
    LoginPage.login(user, pass);
    DashboardPage.verifyDashboardLoaded();
    cy.logAction("COMMON-AUTH", "Admin login successful and Dashboard verified");
});
