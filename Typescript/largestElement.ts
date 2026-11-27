let arr:number[]=[1000,220,320,40];
let largest=arr[0];

for(let i=0;i<arr.length;i++)
{
    if(arr[i]>largest)
    {
        largest=arr[i]
    }
}
console.log(largest)


// let str:string[]=["Ashitha","Akshitha","chiranth"]
// let largeststr=str[0];
// for(let j=0;j<str.length;j++)
// {
//     if(str[j]>largeststr)
//     {
//         largeststr=str[j]
//     }
//  }console.log(largeststr)
let str:string[]=["Ashitha","Akshitha","chiranth","Aksh"]
let smallest=str[0];
for(let j=0;j<str.length;j++)
{
    if(str[j]<smallest)
    {
        smallest=str[j]
    }
}console.log(smallest)

let ar:number[]=[1000,220,320,40];
let smallestarr=ar[0];

for(let i=0;i<ar.length;i++)
{
    if(ar[i]<smallestarr)
    {
        smallestarr=ar[i]
    }
}
console.log(smallestarr)