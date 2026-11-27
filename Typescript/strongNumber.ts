// let a:number=45;

// let sum:number=0;
// let copy:number=a;
// while(a!=0)
// {
//     let rem=a%10;
//     let fact:number=1;
//     for(let i=1;i<=rem;i++)
//     {
//        fact*=i;
//     }
    
//     sum+=fact;
//     a=(a-rem)/10;

// }
// if(sum===copy)
// {
//     console.log("strong")
// }
// else{
//     console.log("Not Strong")
// }




// let num: number = 153;
// let temp: number = num;
// let sum: number = 0;
// let digits: number = num.toString().length;

// while (temp > 0) {
//     let digit: number = temp % 10;
//     sum = sum + digit ** digits;
//     temp = Math.floor(temp / 10);
// }

// if (sum == num) {
//     console.log("Armstrong number");
// } else {
//     console.log("Not an Armstrong number");
// }




// {let a:number=13
// let temp:number=a;
// let sum:number=0;
// while(a!=0)
// {
//     let rem=a%10;
//     let c=rem*rem;
//     sum+=c;
//     a=(a-rem)/10;

// }
// if(sum===temp)
// {
//     console.log("Arm strong number");
// }
// else{
//     console.log("Not Arm strong number")
// }}


{function print(n:number):number
{
    if(n<1){
        return 0 ;
  }
  console.log(n)
    return print(n-1)
}
print(5)}


{function fact(n1:number):number
{
    if(n1===0 || n1===1)
        {
            return 1;
        }
        return n1*fact(n1-1)

}
console.log(fact(5))
    }
