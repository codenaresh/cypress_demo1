describe('drop down value', ()=>{

    it.skip('dorp donw test', ()=>{

        cy.visit('https://www.zoho.com/commerce/free-demo.html')

        cy.get("#zcf_address_country").each(($ele, index, $list)=>{

            const country=$ele.text()

            if(country==='India'){

                cy.wrap(country).click()

                
            }

            cy.writeFile('country.text',country)
            
            
        })
        cy.get('#zcf_address_country').should('have.value','India')
    })

    //  get all the values from drop donw
  
      it('handling multiple  elements', ()=>{

        cy.visit('https://www.saucedemo.com/v1/')

        cy.get('#user-name').type('standard_user')

        cy.get('#password').type('secret_sauce')

        cy.get('#login-button').click()

        cy.wait(2000)

        cy.get("[class='btn_primary btn_inventory']").each(($ele, index,$items)=>{

            expect($items.length).greaterThan(0)

            cy.wrap($ele).eq(0).click()


        })
      })


})