
import { test, expect } from '@playwright/test';
import { log } from 'console';
import fs from 'fs';
import path from 'path';

// const datafile = fs.readFileSync(
//     path.join(__dirname, '../testdata/jsondata2.json'),'utf-8');

// const js1 = JSON.parse(datafile);
import data from '../testdata/jsondata2.json'
//here no need of parsing the json object to typescript object it is implicitly it parse the whole data present in the data
test('Reading multiple data', () => {

    for(const js2 of data)
    {
        console.log(js2.name)
        console.log(js2.age)
        console.log(js2.address)
    }

});
