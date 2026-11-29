class LoginPage {
    // Locators
    elements = {
        loginTitle: () => cy.contains('h5', 'Login'),
        usernameInput: () => cy.get('input[name="username"]'),
        passwordInput: () => cy.get('input[name="password"]'),
        loginBtn: () => cy.get('button[type="submit"]'),
        errorMessage: () => cy.get('.oxd-alert-content-text')
    };

    visit() {
        cy.visit('/web/index.php/auth/login');
        // Wait for the URL and Vue login heading to finish rendering before interacting
        cy.url().should('include', '/auth/login');
        this.elements.loginTitle().should('be.visible');
    }

    enterUsername(username) {
        this.elements.usernameInput()
            .should('be.visible')
            .and('not.be.disabled')
            .clear();
        this.elements.usernameInput().type(String(username), { delay: 30 });
    }

    enterPassword(password) {
        this.elements.passwordInput()
            .should('be.visible')
            .and('not.be.disabled')
            .clear();
        this.elements.passwordInput().type(String(password), { delay: 30 });
    }

    clickLogin() {
        this.elements.loginBtn().should('be.visible').and('not.be.disabled').click();
    }

    login(username, password) {
        this.enterUsername(username);
        this.enterPassword(password);
        this.clickLogin();
    }
}

export default new LoginPage();
