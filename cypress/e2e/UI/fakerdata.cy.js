import { faker } from "@faker-js/faker";

describe('faker data', ()=>{

    it('sample faker data', ()=>{

        const username=faker.person.firstName()

        const lastname=faker.person.lastName()

        cy.writeFile('cypress/fixtures/user.json',{username,lastname})

        cy.fixture('user').then((userdata)=>{

            cy.log(userdata.username)

            cy.log(userdata.lastname)
        })

        


    })
})