import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import Papa from "papaparse";
import PimPage from "../../pages/PimPage";

When("the user creates employees using data from {string}", (csvFileName) => {
    cy.logAction("PIM-DATA", `Loading employee CSV fixture: ${csvFileName}`);

    cy.fixture(csvFileName).then((csvData) => {

        const parsedData = Papa.parse(csvData, {
            header: true,
            skipEmptyLines: true,
            transformHeader: (header) => header.trim(),
            transform: (value) => value.trim(),
        }).data;

        if (!parsedData || parsedData.length === 0) {
            cy.logAction("PIM-WARN", `No records found inside ${csvFileName}`);
            return;
        }

        cy.logAction("PIM-DATA", `Parsed ${parsedData.length} employee record(s) from ${csvFileName}`);

        
        cy.wrap(parsedData).each((emp, index) => {
            const rowNumber = index + 1;
            const randomDigits = Math.floor(100 + Math.random() * 900);
            const uniqueEmployeeId = `${emp.employeeId || "EMP"}${index}${randomDigits}`.slice(0, 10);
            const uniqueUsername = `${(emp.username || emp.firstName).toLowerCase()}_${randomDigits}`;
            const fullName = `${emp.firstName} ${emp.lastName}`;
            const employeePayload = {
                ...emp,
                password: emp.password || "Pass@1234",
            };

            cy.logTestData(`CSV (${csvFileName})`, rowNumber, {
                ...employeePayload,
                generatedEmployeeId: uniqueEmployeeId,
                generatedUsername: uniqueUsername,
            });

            cy.logAction("PIM-ACTION", `[Row ${rowNumber}] Navigating to Add Employee form`);
            PimPage.navigateToAddEmployee();
            cy.logAction("PIM-ACTION", `[Row ${rowNumber}] Filling details for ${fullName} (ID: ${uniqueEmployeeId}, User: ${uniqueUsername})`);
            PimPage.fillEmployeeWithLogin(employeePayload, uniqueEmployeeId, uniqueUsername);
            cy.logAction("PIM-ACTION", `[Row ${rowNumber}] Saving employee record`);
            PimPage.clickSave();
            PimPage.verifyEmployeeCreated(fullName);
            cy.logAction("PIM-VERIFY", `[Row ${rowNumber}] Verified employee created: ${fullName} (ID: ${uniqueEmployeeId})`);
        });
    });
});

Then("all employees from {string} should be saved successfully", (csvFileName) => {
    cy.logAction("PIM-COMPLETE", `All employee records from ${csvFileName} were processed and verified.`);
});
