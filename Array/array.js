/*// without array
let student1="jayprakash"
let student2="gurupal"
let student3="jayprakash"
let student4="gurupal"
console.log(student1);


//with array
let student=["rahul","gurupal","viveak"]
console.log(student);


// array identity
let color=["red","green","blue","yellow","white","black"]
console.log(typeof color);

//empty arrays
let number=[];

console.log(Array.isArray(number));
console.log(typeof number);

const marks=[80,90,100,200]
console.log(marks.length, marks[2]);



//updating array 

let course=["HTML", "CSS","JAVASCRIPT"]

course[1]="REACT"

console.log(course);


//iterating over array

let fruits=["apple","banana", "mango"];
for(let fruit of fruits){
  console.log(fruit);

}

// callback execution 


const values =[2,4,6]
const labeled=values.map((value, index)=>index + ":" +value)
console.log(labeled);


// map transform 

let number1=[1,2,3,4,5,6,];

let doubled=number1.map((number1)=>{
  return number1*2
})
console.log(doubled);


//splice 

let students=["rahul", "aman", "priya"];
students.splice(1,3,"priya")
console.log(students);

//sort()


let fruits1=["mango","apple","orange"];
fruits1.sort();
console.log(fruits1);


// 
const numberss=[100,200,4,5,600]

numberss.sort();
console.log(numberss);

//assending order and decending order

let number2=[100,20,5,40]
number2.sort((a,b)=>a-b)
console.log(number2);


//sort() comp and copy

*//*
let marks2=[100,20,5,40]

const ordered=[...marks2].sort((a,b)=>a-b);
console.log(marks2);
console.log(ordered);*/

/*
const marks=[50,90,70]
const alias=marks;
const copy=marks.slice();
alias.sort((a,b)=>b-a);
console.log(marks);
console.log(copy);*/


const num=[1,2];
let calls=0;

const out=num.map(n=>{calls++; return n*2});
console.log(out,calls);