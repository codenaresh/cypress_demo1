describe('Page 2 - Use Saved Data', () => {
    it('Read user data and use in test', () => {
      cy.readFile('cypress/fixtures/userData.json').then((data) => {
        cy.log('Username:', data.username);
        cy.log('Email:', data.email);
  
    
      });
    });
  });
  