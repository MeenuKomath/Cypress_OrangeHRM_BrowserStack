import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import PimPage from "../../pages/PimPage";
import AdminPage from "../../pages/AdminPage";
import ClaimPage from "../../pages/ClaimPage";

// Track created system usernames & generated full names across steps
let createdUsernames = [];
let createdEmployeeNames = [];

When("the user creates employees and system users from sheet {string} in {string}", (sheetName, excelFileName) => {
    createdUsernames = [];
    createdEmployeeNames = [];
    cy.logAction("EXCEL-DATA", `Reading sheet "${sheetName}" from ${excelFileName}`);

    cy.task("readExcelSheet", { fileName: excelFileName, sheetName }).then((employees) => {
        if (!employees || employees.length === 0) {
            cy.logAction("EXCEL-WARN", `No records found in sheet "${sheetName}"`);
            return;
        }

        cy.logAction("EXCEL-DATA", `Loaded ${employees.length} employee record(s) from "${sheetName}"`);

        cy.wrap(employees).each((emp, index) => {
            const rowNumber = index + 1;
            const randomDigits = Math.floor(100 + Math.random() * 900);
            const uniqueEmployeeId = `${emp.employeeId || "EMP"}${index}${randomDigits}`.slice(0, 10);
            const uniqueUsername = `${emp.username}_${randomDigits}`;
            const fullName = `${String(emp.firstName).trim()} ${String(emp.lastName).trim()}`;
            const employeePayload = {
                ...emp,
                password: emp.password || "Pass@1234",
            };

            cy.logTestData(`Excel (${excelFileName} -> ${sheetName})`, rowNumber, {
                ...employeePayload,
                generatedEmployeeId: uniqueEmployeeId,
                generatedUsername: uniqueUsername,
            });

            // Create Employee + System User Login via PIM
            cy.logAction("PIM-ACTION", `[Row ${rowNumber}] Navigating to Add Employee for ${fullName}`);
            PimPage.navigateToAddEmployee();

            cy.logAction("PIM-ACTION", `[Row ${rowNumber}] Filling employee & login details (ID: ${uniqueEmployeeId}, User: ${uniqueUsername})`);
            PimPage.fillEmployeeWithLogin(employeePayload, uniqueEmployeeId, uniqueUsername);

            cy.logAction("PIM-ACTION", `[Row ${rowNumber}] Saving employee and login credentials`);
            PimPage.clickSave();
            PimPage.verifyEmployeeCreated(fullName);

            // Update arrays inside cy.then() so state is saved only after verification succeeds
            cy.then(() => {
                createdUsernames.push(uniqueUsername);
                createdEmployeeNames.push(fullName);
                cy.logAction("PIM-VERIFY", `[Row ${rowNumber}] Verified employee & user created: ${fullName} (${uniqueUsername})`);
            });
        });
    });
});

When("the user assigns claims using data from sheet {string} in {string}", (sheetName, excelFileName) => {
    cy.logAction("CLAIM-DATA", `Reading sheet "${sheetName}" from ${excelFileName}`);

    cy.task("readExcelSheet", { fileName: excelFileName, sheetName }).then((claims) => {
        if (!claims || claims.length === 0) {
            cy.logAction("CLAIM-WARN", `No records found in sheet "${sheetName}"`);
            return;
        }

        cy.logAction("CLAIM-DATA", `Loaded ${claims.length} claim record(s) from "${sheetName}"`);

        cy.wrap(claims).each((claim, index) => {
            const rowNumber = index + 1;
            const employeeFullName =
                claim.employeeName ||
                claim["Employee Name"] ||
                (claim.firstName && claim.lastName
                    ? `${claim.firstName} ${claim.lastName}`
                    : createdEmployeeNames[index]);

            const eventValue = claim.event || claim.Event || claim["Event Name"] || claim.eventName;
            const currencyValue = claim.currency || claim.Currency || claim["Currency Name"];
            const remarksValue = claim.remarks || claim.Remarks || claim.comment || "";

            cy.logTestData(`Excel (${excelFileName} -> ${sheetName})`, rowNumber, {
                ...claim,
                resolvedEmployee: employeeFullName,
                resolvedEvent: eventValue,
                resolvedCurrency: currencyValue,
            });

            cy.logAction("CLAIM-ACTION", `[Row ${rowNumber}] Navigating to Assign Claim for ${employeeFullName}`);
            ClaimPage.navigateToAssignClaim();

            cy.logAction("CLAIM-ACTION", `[Row ${rowNumber}] Assigning claim | Event: ${eventValue} | Currency: ${currencyValue}`);
            ClaimPage.assignClaim(employeeFullName, eventValue, currencyValue, remarksValue);
            ClaimPage.verifyClaimCreated();
            cy.logAction("CLAIM-VERIFY", `[Row ${rowNumber}] Verified claim saved for ${employeeFullName}`);
        });
    });
});

Then("the user deletes the created system users in Admin module", () => {
    cy.logAction("CLEANUP-START", `Deleting ${createdUsernames.length} created system user(s) in Admin module`);
    AdminPage.navigateToAdminUsers();

    cy.wrap(createdUsernames).each((username, index) => {
        cy.logAction("CLEANUP-ACTION", `[${index + 1}/${createdUsernames.length}] Searching and deleting user: ${username}`);
        AdminPage.searchAndDeleteUser(username);
        AdminPage.verifyUserDeleted();
        cy.logAction("CLEANUP-VERIFY", `Confirmed system user deleted: ${username}`);
    });

    cy.logAction("CLEANUP-COMPLETE", "All created system users cleaned up successfully");
});
