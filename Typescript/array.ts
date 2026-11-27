// let a:number[]=[10,20,30,40,60]
// let removed=a.splice(a.length/2,1,90)
// console.log(removed)
// console.log(a)
// let text:string[]=["Apple","Orange","Mango"]
// let rm=text.splice(0,1,"Papaya","Melon","strawberry")
// console.log(rm)
// console.log(text)

// if(null==undefined){
//     console.log(true)
// }
// else {
//     console.log(false)
// }
// let mobile:{
//     brand:string
//     color:string
//     price:number
//     storage?:string
// }={
//     brand:"Samsung",
//     color:"Black",
//     price:560000,
//     storage:"127GB"
// }
//  mobile.storage="268Gb"
 
//  mobile.price=56789
//  console.log(mobile)
 

// {let arr=[10,30,40,10,50,30]
// let res= arr.sort((x,y)=>(x-y))
// console.log(res)
// for(let i=0;i<res.length;i++)
// {
//     for(let j=i+1;j<res.length;j++)
//     {
//         if(res[i]===res[j])
//     {
//         console.log(res.splice(j,1))
//     }
// }
     
// }
// }
// // let unique:number[]=[]
// // 

// let a = [10, 40, 30, 10, 40, 50];
// let res: number[] = [];

// for (let i = 0; i < a.length; i++) {
//     for (let j = i + 1; j < a.length; j++) {
//         if (a[i] === a[j] && !res.includes(a[i])) {
//             res.push(a[i]);
//         }
//     }
// }

// console.log(res);

// let b :number[]=[10,20,30,10,20]
// let duplicate:number[]=[]
// for(let i=0;i<b.length;i++)
// {
//     if(b.indexOf(b[i])!==i && !duplicate.includes(b[i]))
//     {
//         duplicate.push(b[i])
//     }
// }console.log(duplicate)

// let dup:number[]=[]
//for(let i=0;i<b.length;i++)
// {
//    let count=0;
//    let val=b[i]
//  for(le j=i;j<b.length;j++)
// {
//    if(val===b[i])
// count++
// }
// }
// if(count==2)
// {}


// let a1:number[]=[10,20,30,40,50]
// let count=0
// for(let i=0;i<a1.length;i++)
// {
//     count++
// }
// console.log(count)


// let a2:number[]=[12,15,20,19,34,35,45]
// for(let i=0;i<a2.length;i++)
// {
//     if(a2[i]%3==0 && a2[i]%5===0)
// {
//     console.log(a2[i])
// }
// }

// let a4:number[]=[2,3,2,5,3,2]
// let num1=0
// for(let i=0;i<a4.length;i++)
// {
//      let count1=1
//    for(let j=1;j<a4.length;j++)
//    {
//     if(a4[i]==a4[j])
//     {
//            count1++;
//     }
//    }
//    console.log(`${a4[i]} is ` + count1)
// }

//number of occrence in array


let a3: number[] = [2, 3, 2, 5, 3, 2];

for (let i = 0; i < a3.length; i++) {
    let count = 0;

    for (let j = 0; j < a3.length; j++) {
        if (a3[i] === a3[j]) {
            count++;
        }
    }

    console.log(a3[i] + " = " + count);
}
