describe('Page 1 - Create Data', () => {
    it('Generate user and save to file', () => {
      const userData = { username: 'naresh', email: 'naresh@test.com' };
  
      cy.writeFile('cypress/fixtures/userData.json', userData);
    });
  });
  