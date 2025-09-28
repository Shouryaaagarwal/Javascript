var main = document.querySelector("#main") ; 

var btn = document.querySelector("#cursor") ;

main.addEventListener("mousemove", function(dets){
// console.log(dets.x); 
btn.style.left= dets.x+"px"; 
btn.style.top = dets.y+"px"
})
