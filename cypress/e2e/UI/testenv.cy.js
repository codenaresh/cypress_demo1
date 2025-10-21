describe('Login Test using .env', () => {
  it('should login successfully', () => {

    cy.visit(Cypress.config('baseUrl'));

    cy.get('#user-name').type(Cypress.env('username'));
    cy.get('#password').type(Cypress.env('password'), { log: false });
    cy.get('#login-button').click();

  });
});
