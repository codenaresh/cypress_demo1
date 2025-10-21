describe('handling iframes', ()=>{

    it('iframe test', ()=>{

        const url='https://the-internet.herokuapp.com/iframe'

        cy.visit(url)
        cy.get('[aria-label="Close"]').click({force:true})

        cy.get('#mce_0_ifr').then(($iframe)=>{

            const iframe=$iframe.contents().find('body')

            cy.wrap(iframe).clear().click()
            .type('hello i frame')
            
        })
    })
})