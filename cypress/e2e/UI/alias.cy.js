
describe('test alias', ()=>{

    it('test alaisa', ()=>{

        cy.visit('https://the-internet.herokuapp.com/tables')

        cy.get('#table1>tbody>tr').first().as('first')

        cy.get('@first').find('td').eq(3).should('have.text','$50.00')
    })

    it.only('read env varbale', ()=>{

        const username = Cypress.env('username');
    const password = Cypress.env('password');

    cy.log(username, password)


    })
})