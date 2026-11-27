// function displayDetail(callback:(student:{name:string,age:number})=>void){
//     callback({
//         name:"Tom",
//         age:25
//     });
// };
// displayDetail((student)=>{
//     console.log(student.name)
//     console.log(student.age)
// });

// let a:{
//     name: string
//     age:number
// }={
//     name:"Alex",
//     age:22
// }
// a={
//     name:"ammu",
//     age:23
// }
// console.log(a)

// let a:number;
// console.log(a)
// var b:number;
// console.log(b) 

// let a:null;
// console.log(typeof(null))

// let a="hello"  
//  console.log(a.includes(("hello,hi"),1))     



let a = [5, 10, 15];

for (let i in a) {
    if (i == "1") {
        continue;
    }
    console.log(a[i as any]);
}

for (let i of a) {
    if (i == 10) {
        continue;
    }
    console.log(i);
}

a.forEach((i) => {
    if (i == 10) {
        return;
    }
    console.log(i);
});

