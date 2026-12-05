/*function greet(name){
  return `welcome  to appwars ${name}`
}
console.log(greet("gurupal and jayprash"));


*/

/*function add(a,b){
  console.log(a+b);
}
add(10,20)*/
/*
function show(value){
  return value;

}
function given(value){
  return value;
}

console.log("show returned", show(30));
console.log("given returned", given(30));

*/


/*function showNumber(...numbers){
  console.log(numbers);
}
showNumber(10,20,30,40)*/


/*function calculateSum(...numbers){
  let total=0;
  for(let number of numbers){
    total +=number
  }
  return total;
}
console.log(calculateSum(10,20,30));*/



/*let frontend=["HTML", "CSS","JAVASCRIPT"];
let backend=["Node.js","express","MONGODB"];


let skils=[...frontend, ...backend];

console.log(skils);*/

let studentDetails={
  name :"sateesh",
  course:"B.tech",
  durations:"2026-2030",
  totalFee:"400000"
}
let updateStudentDetails={
  ...studentDetails,
  updatedtotalfee:"50000"
}
console.log(updateStudentDetails);













