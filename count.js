let count=0;
let increase;
let decrease;
let reset;

document.getElementById("myCount").textContent=count
document.getElementById("inc").onclick= function (){
count+=1
document.getElementById("myCount").textContent=count;
}
document.getElementById("rst").onclick= function (){
count=0;
document.getElementById("myCount").textContent=count;
}
document.getElementById("dec").onclick= function (){
count-=1
document.getElementById("myCount").textContent=count;
}
