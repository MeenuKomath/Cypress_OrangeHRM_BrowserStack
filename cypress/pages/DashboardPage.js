class DashboardPage {

  elements = {
    headerTitle: () => cy.get('.oxd-topbar-header-breadcrumb h6')
  };

    verifyDashboardLoaded() {

    cy.url().should('include', '/dashboard');
    this.elements.headerTitle().should('have.text', 'Dashboard');
  }
}

export default new DashboardPage();
