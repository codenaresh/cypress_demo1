describe('Database Validation Test', () => {
    it('fetches data from MySQL', () => {
      cy.task('queryDatabase', 'SELECT * FROM employee where deaprtment="java"').then((result) => {
        cy.log('User data:', JSON.stringify(result));
       expect(result[0].id).to.equal(101);
       expect(result[0].salary).to.equal(2000);
      });
    });
  });
  