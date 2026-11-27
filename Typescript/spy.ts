// let n=function largestDigit(a:number[]=[121,345,324,567])
// {
//     let sum:number=0;
// for(let i=0;i<=a.length;i++)
// {
//     let b=a[i]
//     let rem=b%10;
//     sum+=rem;
//     b=(b-rem)/10
// }
//  console.log(sum)
// }()


function sumOfNum(a:number,b:number):number
{
    let sum:number=0;
    for(let i=a;i<=b;i++)
    {
       let largestDigit=a%10;
       if(largestDigit!==0 && i%largestDigit===0)
       {
        sum+=i;
       }
    }
   return sum 
}console.log(sumOfNum(2,8)) 