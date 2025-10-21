describe('target property',()=>{

    it('target property', ()=>{

        const url='https://the-internet.herokuapp.com/windows'

        cy.visit(url)

        cy.contains('Click Here').invoke('removeAttr','target').click()

        // go back to parent tab

        cy.go('back')

        cy.contains('Click Here').should('have.text','Click Here')
    })
})