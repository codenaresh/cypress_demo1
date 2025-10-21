describe('sample test iframe',()=>{

    it('sample test i frame', ()=>{

        cy.visit('https://the-internet.herokuapp.com/iframe')

        cy.get('#mce_0_ifr').then(($iframe)=>{

            const iframecontent=$iframe.contents().find('body')

            cy.wrap(iframecontent)
            .clear()
            .click()
            .type('hello naresh')
        })


    })
})