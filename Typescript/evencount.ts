function countPrint()
{
    let num:number[]=[2,4,6,8,9,5,1,7,3];
    let sum=0;
    let count:number=0;
    let count1=0
    let sum1:number=0;
    for(let i=0;i<num.length;i++)
    {
        if(num[i]%2==0)
        {
            count++
            sum+=num[i];
        
        }
        
    
    else{
        
            count1++;
            sum1+=num[i];
        }
    }
    console.log(count)
    console.log(sum);
    console.log(count1)
    console.log(sum1)
}
countPrint()