
describe('data driven test sample', () => {


    it('data driven test', () => {

        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

        cy.fixture('orangehrm').then((data) => {

            data.forEach(userdata => {

                cy.get("[name='username']").type(userdata.username)
                cy.get("[name='password']").type(userdata.password)
                cy.get("[type='submit']").click()

                if (userdata.username === 'Admin' && userdata.password === 'admin123') {

                    cy.get('.oxd-text oxd-text--p oxd-alert-content-text')
                        .should('have.text', userdata.expected)
                }

                else {

                    cy.get('.oxd-text oxd-text--p oxd-alert-content-text')
                        .should('have.text', userdata.expected)

                }



            });
        })
    })
})