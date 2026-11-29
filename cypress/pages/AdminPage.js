class AdminPage {

    elements = {
        adminMenu: () => cy.contains('.oxd-main-menu-item', 'Admin'),
        systemUsersHeader: () => cy.contains('h5', 'System Users'),
        usernameSearchInput: () => cy.contains('.oxd-input-group', 'Username').find('input'),
        searchBtn: () => cy.get('button[type="submit"]'),
        loadingSpinner: () => cy.get('.oxd-loading-spinner'),
        tableRows: () => cy.get('.oxd-table-body .oxd-table-row'),
        deleteIconBtn: () => cy.get('.oxd-table-cell-actions button .bi-trash').parent(),
        confirmDeleteBtn: () => cy.get('.oxd-dialog-container-default button').contains('Yes, Delete'),
        toastMessage: () => cy.get('.oxd-toast-content-text')
    };

    navigateToAdminUsers() {

        this.elements.adminMenu().click();
        cy.url().should('include', '/admin/viewSystemUsers');
        this.elements.systemUsersHeader().should('be.visible');
    }

    searchAndDeleteUser(username) {
       
        this.elements.usernameSearchInput().should('be.visible').and('not.be.disabled').clear();
        this.elements.usernameSearchInput().type(String(username), { delay: 30 });
        this.elements.searchBtn().should('be.visible').click();

        cy.get('body').then(($body) => {

            if ($body.find('.oxd-loading-spinner').length > 0) {
                this.elements.loadingSpinner().should('not.exist');
            }
        });

        this.elements.tableRows().should('have.length', 1).and('contain.text', String(username));
        this.elements.deleteIconBtn().should('be.visible').click();
        this.elements.confirmDeleteBtn().should('be.visible').click();
    }

    verifyUserDeleted() {

        this.elements.toastMessage().should('contain.text', 'Successfully Deleted');
    }
}

export default new AdminPage();
