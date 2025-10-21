const xlsx= require('xlsx')

const fs= require('fs')

// task 1  read data from excel file and convert into json file

//read excel file

const wb=xlsx.readFile('./appdata.xlsx',{dateNF:'mm/dd/yyyy'})

console.log(wb.SheetNames)

const ws= wb.Sheets['products']

console.log(ws)

// after reading sheet daat convert into json

const data= xlsx.utils.sheet_to_json(ws,{raw:false})
//console.log(data)

// write that data into json fille

fs.writeFileSync('cypress/fixtures/datajson11.json',JSON.stringify(data,null,2))

