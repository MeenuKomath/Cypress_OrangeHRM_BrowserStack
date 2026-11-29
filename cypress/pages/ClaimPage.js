class ClaimPage {
    elements = {
        claimMenu: () => cy.contains(".oxd-main-menu-item", "Claim"),
        assignClaimTab: () => cy.contains(".oxd-topbar-body-nav-tab", "Assign Claim"),
        assignClaimHeader: () => cy.contains(".orangehrm-main-title", "Create Claim Request"),
        employeeNameInput: () => cy.contains(".oxd-input-group", "Employee Name").find("input"),
        autocompleteOption: () => cy.get(".oxd-autocomplete-dropdown .oxd-autocomplete-option"),
        eventDropdown: () => cy.contains(".oxd-input-group", "Event").find(".oxd-select-text"),
        currencyDropdown: () => cy.contains(".oxd-input-group", "Currency").find(".oxd-select-text"),
        dropdownOptions: () => cy.get(".oxd-select-dropdown .oxd-select-option"),
        remarksTextarea: () => cy.contains(".oxd-input-group", "Remarks").find("textarea"),
        createBtn: () => cy.get('button[type="submit"]'),
        toastMessage: () => cy.get(".oxd-toast-content-text")
    };

    navigateToAssignClaim() {
        this.elements.claimMenu().click();
        cy.url().should("include", "/claim/viewAssignClaim");
        this.elements.assignClaimTab().should("be.visible").click();

        // Wait for the (page load) to /claim/assignClaim and form title to finish rendering
        cy.url().should("include", "/claim/assignClaim");
        this.elements.assignClaimHeader().should("be.visible");
    }

    assignClaim(employeeFullName, eventName, currency, remarks) {
        const cleanName = String(employeeFullName || "").trim();
        const nameParts = cleanName.split(/\s+/);
        const firstName = nameParts[0];
        const lastName = nameParts[nameParts.length - 1];
        const searchQuery = `${firstName} ${lastName}`;

        // 1. Confirm form is loaded and input is ready
        this.elements.assignClaimHeader().should("be.visible");
        this.elements.employeeNameInput()
            .should("be.visible")
            .and("not.be.disabled")
            .focus();

        // 2. Set value atomically without .clear() or .type() so KeyboardEvent is never triggered
        this.elements.employeeNameInput()
            .should("be.visible")
            .invoke("val", searchQuery)
            .trigger("input")
            .trigger("keyup");

        // 3. Wait for debounce + API response to finish
        cy.get(".oxd-autocomplete-dropdown", { timeout: 15000 })
            .should("be.visible")
            .and("not.contain.text", "Searching");

        const nameRegex = new RegExp(`${firstName}.*${lastName}`, "i");
        cy.contains(".oxd-autocomplete-option", nameRegex, { timeout: 10000 })
            .should("be.visible")
            .click();

        // 4. Select Event
        this.elements.eventDropdown().should("be.visible").click();
        this.elements.dropdownOptions().contains(String(eventName).trim()).click();

        // 5. Select Currency
        this.elements.currencyDropdown().should("be.visible").click();
        this.elements.dropdownOptions().contains(String(currency).trim()).click();

        // 6. Enter Remarks & Submit
        if (remarks) {
            this.elements.remarksTextarea()
                .should("be.visible")
                .invoke("val", String(remarks))
                .trigger("input");
        }

        this.elements.createBtn().should("be.visible").and("not.be.disabled").click();
    }


    verifyClaimCreated() {
        this.elements.toastMessage().should("contain.text", "Successfully Saved");
        cy.url().should("include", "/claim/assignClaim/id/");
        cy.contains(".orangehrm-main-title", "Assign Claim").should("be.visible");
    }
}

export default new ClaimPage();
