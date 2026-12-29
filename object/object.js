//litral method
/*
const student={

name:"Rahul",
age:22,
city:"Noida"
}
console.log(student);


// new object

const student1= new Object()

student1.name="sateesh";
student1.age=22;
student1.course="mern";
student1.branch="cse";

console.log(student1);


//factory function


function createStudent(name,age){
  return{
    name:name,
    age:age
  }

}
const students1=createStudent("rahul",21);
const students2=createStudent("vinod",22)

console.log(students1);
console.log(students2);


//dot notation

const studentdata={
  name:"manish",
  age:32,
  course:"mern"
}
console.log(studentdata.name);
console.log(studentdata.age);
console.log(studentdata.course);

//
const student5 = {
 name: "Sateesh",
 age: 22
};
const key ="name";
console.log(student5.name);
console.log(student5[key]);
console.log(student5.key);



//add property


const student={
  name:"sateesh",
  age:22,
};
delete student.name
console.log(student);
*/


/*


const student={
  name:"sateesh",
  age:22,

  address:{
    city:"noida",
    state:"uttrapradesh",
    pincode:201301
  }
};
console.log("city:"+student.address.city);
console.log("state:"+student.address.state);
console.log("pincode:"+student.address.pincode);*/
/*
const user={
  name:"sateesh",

  education:{
    collage:"appwars",


    degree:{
      name:"b.tech"
    }
  }

}
console.log(user.education.degree.name);
*/

/*const number1={
  number:22
};
const number2=number1;

number2.name=25

console.log(number1.name);
console.log(number2.name);


*/

/*
const a={
  address:{
    city:"noida"
  }
};
const b={...a};
console.log(a===b, a.address===b.address);
b.address.city="delhi"
console.log(a.address.city);*/
/*

const student={
  name:"rahul",
  age:22,
}
Object.freeze(student)
student.age=35
student.name="gurupal"

console.log(student.name);*/

/*
const student={
  data:{
    name:"jayprakash",
     DOB:"02/02/2004"},

  address:"noida"
}
Object.freeze(student)

student.address="delhi"
console.log(student.address);*/


/*
const student={
  name:"rahul",
  age:22,
}
Object.freeze(student)


delete student.age;

console.log(student.age);
*/

/*
const student={
  name:"sateesh",
  course:"mern",


  showDetals: function(){


    console.log(this.course);
  }
}
student.showDetals()*/


const student={
  name:"sateesh",


  showName(){
    const display=()=>{
      console.log(this.name);
    }
    display()

  }
}

student.showName()