
 var isStatus = document.querySelector("h5") ; 
 var clicks = document.querySelector("#add"); 

 var check = 0 ;
 clicks.addEventListener("click", function(){  
    if(check==0){
        clicks.innerHTML="Remove";
         isStatus.innerHTML="Added As Friend" ;  
         check=1 ;
    } 
    else{

        clicks.innerHTML = "Add Friend" ;
        isStatus.innerHTML = "Stranger" 
        check=0;
    }

    


     

 })  


//  var clicks2 = document.querySelector("#remove") ;

//  clicks2.addEventListener("click",function(){ 
//     isStatus.innerHTML="Stranger" ; 

//  })