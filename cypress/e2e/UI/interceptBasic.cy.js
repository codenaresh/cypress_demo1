describe('sample intercept', () => {

    it('sample test', () => {

        cy.visit('https://jsonplaceholder.typicode.com/')

        cy.intercept({

            path: '/posts'
        }).as('posts')

        cy.get("table:nth-of-type(1) [href='/posts']").click()

        cy.wait('@posts').then((res)=>{

            cy.log(JSON.stringify(res))

            expect(res.response.body).to.have.length(100)
        })


    })

    it('sample test for mocking the response', () => {

        cy.visit('https://jsonplaceholder.typicode.com/')

        cy.intercept('GET','/posts',{totalpost:3}).as('posts')

        cy.get("table:nth-of-type(1) [href='/posts']").click()

        cy.wait('@posts').then((inter)=>{

            cy.log(inter.response.body)
        })

    

    })

    it.only('mocking response from fixture', ()=>{
     
        cy.visit('https://jsonplaceholder.typicode.com/')

        cy.intercept('GET','/posts',{fixture:'example'}).as('posts')

        cy.get("table:nth-of-type(1) [href='/posts']").click()

        cy.wait('@posts')



    })
})