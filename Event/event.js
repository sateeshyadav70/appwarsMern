/*const button=document.getElementById("btn")
const message=document.getElementById("message")

button.addEventListener("click",()=>{
  message.textContent="hello appwars";
  console.log("button clicked");
});


//Anonymous,arrow and named handlers



const button=document.getElementById("btn")

button.addEventListener("click",()=>{
  alert("hello please attend this sesson on time")
});



const button=document.getElementById("btn")

function handleClick(){
  console.log("clicked");
}
button.addEventListener("click",handleClick)

*/



const button=document.getElementById("btn")
const logA=()=>console.log("A");
const logB=()=>console.log("B");


button.addEventListener("click",logA)
button.addEventListener("click",logB)
button.addEventListener("click",()=>{
  console.log("once");
},{once:true})


