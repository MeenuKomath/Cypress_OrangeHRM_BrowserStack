class PimPage {

    elements = {
        pimMenu: () => cy.contains('.oxd-main-menu-item', 'PIM'),
        addEmployeeTab: () => cy.contains('.oxd-topbar-body-nav-tab', 'Add Employee'),
        addEmployeeHeader: () => cy.contains('h6', 'Add Employee'),
        firstNameInput: () => cy.get('input[name="firstName"]'),
        middleNameInput: () => cy.get('input[name="middleName"]'),
        lastNameInput: () => cy.get('input[name="lastName"]'),
        employeeIdInput: () => cy.contains('.oxd-input-group', 'Employee Id').find('input'),
        createLoginSwitch: () => cy.get('.oxd-switch-input'),
        usernameInput: () => cy.contains('.oxd-input-group', 'Username').find('input'),
        passwordInput: () => cy.contains('.oxd-input-group', 'Password').find('input').first(),
        confirmPasswordInput: () => cy.contains('.oxd-input-group', 'Confirm Password').find('input'),
        saveBtn: () => cy.get('button[type="submit"]'),
        toastMessage: () => cy.get('.oxd-toast-content-text'),
        personalDetailsHeader: () => cy.contains('h6', 'Personal Details')
    };

    navigateToAddEmployee() {

        this.elements.pimMenu().click();
        cy.url().should('include', '/pim/viewEmployeeList');
        this.elements.addEmployeeTab().should('be.visible').click();
        cy.url().should('include', '/pim/addEmployee');
        this.elements.addEmployeeHeader().should('be.visible');
    }

    fillEmployeeWithLogin(emp, uniqueEmployeeId, uniqueUsername) {
       
        this.elements.firstNameInput().should('be.visible').and('not.be.disabled').clear();
        this.elements.firstNameInput().type(String(emp.firstName), { delay: 30 });

        if (emp.middleName) {

            this.elements.middleNameInput().should('be.visible').clear();
            this.elements.middleNameInput().type(String(emp.middleName), { delay: 30 });
        }

        this.elements.lastNameInput().should('be.visible').clear();
        this.elements.lastNameInput().type(String(emp.lastName), { delay: 30 });
        this.elements.employeeIdInput().should('be.visible').clear();
        this.elements.employeeIdInput().type(String(uniqueEmployeeId), { delay: 30 });
        this.elements.createLoginSwitch().should('be.visible').click();
        this.elements.usernameInput().should('be.visible').and('not.be.disabled').clear();
        this.elements.usernameInput().type(String(uniqueUsername), { delay: 30 });
        this.elements.passwordInput().should('be.visible').and('not.be.disabled').clear();
        this.elements.passwordInput().type(String(emp.password), { delay: 30 });
        this.elements.confirmPasswordInput().should('be.visible').and('not.be.disabled').clear();
        this.elements.confirmPasswordInput().type(String(emp.password), { delay: 30 });
    }

    clickSave() {

        this.elements.saveBtn().should('be.visible').and('not.be.disabled').click();
    }

    verifyEmployeeCreated(fullName) {

        this.elements.toastMessage().should('contain.text', 'Successfully Saved');
        cy.url().should('include', '/pim/viewPersonalDetails');
        this.elements.personalDetailsHeader().should('be.visible');
        cy.contains('h6', fullName).should('be.visible');
    }
}

export default new PimPage();
