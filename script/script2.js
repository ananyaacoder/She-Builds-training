 function avg(marks1, marks2)
        {
            return (parseFloat(marks1+marks2))/2;
        }
        
function grade(average)
{
    if(average>=75 && average<=100)
{
    document.write("<br>DISTINCTION")
}
else if(average>=60 && average<=74)
{
    document.write("<br>A")
}
else if(average>=50 && average<=59)
    {
     document.write("<br>B")
    }
else if(average>=35 && average<=49)
{
    document.write("<br>C")
}
else{
    document.write("<br>FAIL")
}
}