import { Before, After, attach } from "@badeball/cypress-cucumber-preprocessor";

Before(({ pickle }) => {
    const msg = `[SCENARIO-START] Starting scenario: ${pickle.name}`;
    attach(msg, "text/plain");
    cy.logAction("SCENARIO-START", `Starting scenario: ${pickle.name}`);
});

After(({ pickle, result }) => {
    const status = result?.status || "UNKNOWN";
    const msg = `[SCENARIO-END] Finished scenario: ${pickle.name} | Status: ${status}`;
    attach(msg, "text/plain");
    cy.logAction("SCENARIO-END", `Finished scenario: ${pickle.name} | Status: ${status}`);
});
