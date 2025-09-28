// var elem = document.querySelectorAll(".elem") ; 
// elem.forEach(function(val1){
// val1.addEventListener("mouseenter", function(){ 
//     console.log("enter");
// });
// val1.addEventListener("mouseleave", function(){ 
//     console.log("leave");
// });
// });
 
var elems = document.querySelectorAll(".elem");
elems.forEach(function (val1) {
    val1.addEvent("mouseenter", function () {
        // console.log("mouseenter fired"); 
        // val1.style.backgroundColor="red"; 
        val1.childNodes[3].style.opacity=1;

    });
    val1.addEventListener("mouseleave", function () { 
        // val1.style.backgroundColor="transparent"; 
        val1.childNodes[3].style.opacity=0; 

    }); 
    
    val1.addEventListener("mousemove", function (dets) { 
        // val1.style.backgroundColor="transparent"; 
        val1.childNodes[3].style.left=dets.x+"px"; 
        // val1.childNodes[3].style.top=dets.y+"px"; 

    }); 
    
});



// var img1 = document.querySelector("#elem1 img") ;

// elem.addEventListener("mousemove" , function(dets){
//     img1.style.left=dets.x+"px"
//     img1.style.top=dets.y+"px"
// }) 

// elem.addEventListener("mouseenter" , function(dets){
//     img1.style.opacity='1';
// })
// elem.addEventListener("mouseleave" , function(dets){
//     img1.style.opacity='0';
// })