/*function greet(){
  console.log("hello");

}
greet()*/




/*const greet=()=>{
  console.log("welcome");
};
greet()*/


/*const add=a=>a+a;

console.log(add(10,20));



const square=(number)=> number*number;

console.log(square(5));*/


/*const square=n=>{

  return n*n
}

console.log(square(25));*/


/*const record={
  name:"gurupal",
  age:22,
  show(){
    const readname=()=>this.name;
    const readAge=()=>this.age
    return 
        
  }
}
console.log(record.show());*/


/*const student={
  name:"gurupal",
  age:22,

  showDetails:function(){
    console.log(this.name);
    console.log(this.age);
  }
}
student.showDetails()*/



function greet(name, callback){
  console.log(`HELLO ${name}`);
  callback()
}

function sayBye(){
  console.log("Goodebye!");
}
greet("GRURPAL", sayBye)

