let screen = document.getElementById("input");

function display(num){
    screen.value+=num;
}
 function clean(cl){
   screen.value='';
 }
 function equal(calculator){
    screen.value=eval(screen.value);
    
 }
function erase(){
    screen.value=screen.value.slice(0,-1)
}

 


 

 
