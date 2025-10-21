describe('test check',()=>{

    it('sample test check',()=>{

        cy.visit('https://the-internet.herokuapp.com/checkboxes')

        cy.get("[type=checkbox]:eq(1)").then((check)=>{

            cy.log(check.text())
        })

        cy.get("[type=checkbox]:eq(0)").check().should('be.checked')

        cy.get("[type=checkbox]:eq(1)").should('be.checked')
    })
})