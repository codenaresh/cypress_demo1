describe('perform acciblity testing',()=>{

    it('test accisblity testing',()=>{

        cy.visit('https://the-internet.herokuapp.com/')

        cy.injectAxe()

        cy.checkA11y()
    })
})