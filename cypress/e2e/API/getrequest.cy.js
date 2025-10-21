describe('hello cypress',()=>{

    it.skip('sample test', ()=>{

        cy.request({

            method:'GET',
            url:'http://localhost:3000/posts'
        }).then((res)=>{

            cy.log(JSON.stringify(res))

            expect(res.status).to.eq(200)

            expect(res.body).to.be.an('array')

            expect(res.body[0]).to.have.property('id', "1")

    
        })

        
    })

    it("get api example", ()=>{

        cy.request({

            url:"https://jsonplaceholder.typicode.com/posts",
            method:'GET'
        }).then((res)=>{

            cy.log(JSON.stringify(res))

            expect(res.status).to.eq(200)
        })
    })
})

