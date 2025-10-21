// read data from xls xnad convert into json and put it into fixture and readt that data

const xlsx=require('xlsx')

const fs= require('fs')

// step1 : reda the file

const wb= xlsx.readFile('C://Users//Lenovo//Desktop//Data.xlsx',{dateNF:'mm/dd/yyyy'})

const sheet=wb.Sheets['Products']

const jsondata=xlsx.utils.sheet_to_json(sheet,{raw:false})
console.log(jsondata);

fs.writeFileSync('cypress//fixtures//data1.json',JSON.stringify(jsondata,null,2))
