describe('get complte table data',()=>{

    it('get table data',()=>{

        cy.visit('https://the-internet.herokuapp.com/tables')

        cy.get('#table1>tbody>tr').each(($row, index, $rowlist)=>{

            cy.wrap($row).within(()=>{

                cy.get('td').each(($celldata,index,$data)=>{

                    cy.log($celldata.text())

                    
                })
            })
        })
    })

    it('assert first tbale row',()=>{

        cy.visit('https://the-internet.herokuapp.com/tables')

        cy.get('#table1>tbody>tr:eq(0)>td').should('have.length',6)
    })

    
    it('single row data assert',()=>{

        cy.visit('https://the-internet.herokuapp.com/tables')

        cy.get('#table1>tbody>tr').first().within(()=>{

            cy.get('td').eq(3).should('have.text','$50.00')
            
        })
})
 
it.only('single row data assert',()=>{

    cy.visit('https://the-internet.herokuapp.com/tables')

    cy.get('#table1').contains('Conway').parent()
    .within(()=>{

        cy.get('td').eq(4).should('have.text','http://www.timconway.com')
    })
})

})