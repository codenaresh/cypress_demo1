
describe('upload file', ()=>{

    it('sample file upload',()=>{

        cy.visit('https://the-internet.herokuapp.com/upload')

        const fileName='example.json'

        cy.fixture('example').then((filecontent)=>{

            cy.get('#file-upload').attachFile(' fixture/demo.png')
        })
    })

   
})