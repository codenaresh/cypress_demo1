

describe('fxiture', ()=>{

    it('test fxiure', ()=>{

        cy.fixture('data1').then((data)=>{

            data.forEach(data => {

                cy.log(` products is ${data.Name}, paid: ${data.Quantity}, price is ${data.price}`)
                
            });
        })
    })
})