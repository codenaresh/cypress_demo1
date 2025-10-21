const neatscv= require('neat-csv')
describe('reading csv file', ()=>{

    let table;

    it('reading csv file', ()=>{

        cy.fixture('contact.csv').then(neatscv)
        .then((data)=>{

            table=data[0].name

            cy.log(JSON.stringify(table))
        })


    })
})