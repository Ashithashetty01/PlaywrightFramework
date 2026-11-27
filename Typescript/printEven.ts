






function printEven(num:number)
{
    for(let i=1;i<=num;i++)
    {
        if(i%2==0)
        {
            console.log(i);
        }
       
    }
}printEven(10)



function printOdd(num:number)
{
    for(let i=1;i<=num;i++)
    {
        if(i%2!=0)
        {
            console.log(i);
        }
       
    }
}printOdd(12);



(function Even(n:number){
    for(let m=1;m<=n;m++)
    {
        if(m%2==0)
        {
        console.log("Even")
        }else{
            console.log("Odd")
        }
    }
})(12)