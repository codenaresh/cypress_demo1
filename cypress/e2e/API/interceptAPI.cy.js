describe('sample interception',()=>{

    it('sample test ingeration',()=>{

        cy.visit('https://jsonplaceholder.typicode.com/')

        cy.intercept({

            path:'/posts'
        }).as('posts')

        cy.get("table:nth-of-type(1) a[href='/posts']").click()

        cy.wait('@posts').then((res)=>{

            cy.log(JSON.stringify(res))
        })

        
    })
})