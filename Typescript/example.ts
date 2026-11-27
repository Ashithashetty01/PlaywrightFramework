// function test()
// {
//     var a:number=20;
//     console.log(a)
// }
// test()


// if (true){
//     let a:number=20;
//     console.log(a)
// }

// let b:number=90;
// let c:string="50";
// console.log(b);

// function print(num:number)
// {
//     while(num<1)
//     {
//         return;
//     }
//     console.log(num)
//     print(num-1)
// }print(5)



// function factorial(n:number):number
// {
//     let fact:number=1;
//     if(n<=1)
//     {
//         return 1;
//     }
//     return n*factorial(n-1)
// }
// console.log(factorial(5))

// function sumOfNum(a:number):number
// {
//     let sum:number=0;
//     while(a<=1)
//     {
//         return 1
//     }
//     return a+sumOfNum(a-1)
// }
// console.log(sumOfNum(6))



function fibonacci(n:number):number
{
    if(n<=1)
    {
        return n;
    }
    return fibonacci(n-1)+fibonacci(n-2)

}
console.log(fibonacci(8))









