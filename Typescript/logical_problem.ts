// let arr:number[]=[10,20,30,40];
// console.log(arr.length);
// let arr:number[]=[1,3,4,56,78]
// let sum=0;
// for(let i=0;i<arr.length;i++)
// {
//     if(arr[i]%2!==0)
//     {
//         sum=+arr[i]
//     }
// }
// console.log(sum);


// // let a:number[]=[10,20,5,15,7]
// // let max=a[0];
// // for(let i=0;i<a.length;i++)
// // {
// //     if(a[i]>max)
// //     {
// //         max=a[i]
// //     }
// // }
// // console.log(max)

// // let res=a.sort((x,y)=>x-y)
// // console.log(res.at(-1))


// // let b:number[]=[20,3,40,50,90]
// // let min=b[0]
// // for(let i=0;i<b.length;i++)
// // {
// //     if(b[i]<min)
// //     {
// //         min=b[i]
// //     }
// // }
// // console.log(min)

// let str="Ashitha"
// for(let i=0;i<str.length;i++){
//     if(str=='a' || str=='e' || str=='i' || str=='o' || str=='u' || str=='A' || str=='E' || str=='I' || str=='O' || str=='U')
//     {
//         console.log(str)
//     }
// }

// let str1="Ashitha"
// for(let i=0;i<str.length;i++){
//     if(str1=='a' || str1=='e' || str1=='i' || str1=='o' || str1=='u' || str1=='A' || str1=='E' || str1=='I' || str1=='O' || str1=='U')
//     {
//         console.log(str1)
//     }else{
//         console.log(str1)
//     }
// }
//or other way
// let s:string='Ashitha'
// let vowel:string=""
// for(let i=0;i<s.length;i++)
// {
//     let v=s[i]
//     if(v=='a' || v=='e' || v=='i' || v=='o' || v=='u' || v=='A' || v=='E' || v=='I' || v=='O' || v=='U')
//     {
//         vowel=vowel+v
//     }

// }
// console.log(vowel)

let n: number = 64;
let binary: string = "";

while (n > 0) {
    let rem = n % 2;
    binary = rem + binary;
    n = (n-rem)/2;
}

console.log(binary);


for (let i = 1; i <= 4; i++) {
    let str = "";

    for (let j = 1; j <= i; j++) {
        str = str + j;
    }

    console.log(str);
}

for (let i = 4; i >= 1; i--) {
    let str = "";

    for (let j = 1; j <= i; j++) {
        str = str + j;
    }

    console.log(str);
}

for (let i = 1; i <= 4; i++) {
    let str = "";

    for (let j = 1; j <= 4 - i; j++) {
        str = str + "  ";
    }

    for (let k = 1; k <= i; k++) {
        str = str + k + " ";
    }

    console.log(str);
}

for (let i = 4; i >= 1; i--) {
    let str = "";

    for (let s = 1; s <= 4 - i; s++) {
        str = str + "  ";
    }

    for (let j = 1; j <= i; j++) {
        str = str + j;
    }

    console.log(str);
}























