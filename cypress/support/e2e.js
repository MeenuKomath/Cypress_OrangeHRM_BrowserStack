import "./commands";

Cypress.on("uncaught:exception", (err, runnable) => {
    return false;
});

require('browserstack-cypress-cli/bin/testObservability/cypress');
