import {test,expect} from '@playwright/test'
import fs from 'fs'
import path from 'path'


 const datafile=fs.readFileSync(path.join(__dirname,'../testdata/jsondata.json'),'utf-8')  
 const js1= JSON.parse(datafile)
 test('Reading single data',()=>
{
    
    console.log(js1.greet)
    
})

