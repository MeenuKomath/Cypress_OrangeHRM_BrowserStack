/**
 * Custom command to log actions to Cypress Runner & CI/BrowserStack Console
 */
Cypress.Commands.add("logAction", (tag, message) => {
    const formattedMessage = `[${tag}] ${message}`;
    cy.log(formattedMessage);
    cy.task("log", formattedMessage, { log: false });
});

/**
 * Custom command to log active data-driven row details (Excel / CSV / JSON)
 */
Cypress.Commands.add("logTestData", (sourceType, rowIndex, dataObj) => {
    const safeData = { ...dataObj };
    if (safeData.password) safeData.password = "********";

    const summary = `Data Source: ${sourceType} | Row/Record: ${rowIndex} | Payload: ${JSON.stringify(safeData)}`;
    cy.log(summary);
    cy.task("log", `[DATA-DRIVEN] ${summary}`, { log: false });
});
