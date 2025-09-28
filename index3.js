
var outputs = [] ;
var num = 1 ;

function fizzbuzz(){

     if(num%3===0 && num%5===0) {
        outputs.push("FizzBuzz");
    } 
    else if(num%3===0){
        outputs.push("Fizz") ; 
    } 
   else if (num%5===0) {
        outputs.push("Buzz") ; 
    } 
    
    else{
        outputs.push(num) ;
    }
     num=num+1 ;
    console.log(outputs);
}
