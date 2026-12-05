/*let i=1;

while(i<=5){
 
  i++;
   console.log(i);
  
}*/



/*let water=0;

while(water<100){
  water +=10
  console.log("filling water");
}
console.log("motor off");*/
/*
let i=1;
do{
  console.log(i);
  i++;
}while(i<=5)
*/


/*
[1,2,3,4,5,6,7,8,9,10].forEach((n)=>{
  if(n===9) return;
  console.log(n);
})*/
  
/*
let student={
  name:"gurupal singh",
  age:22,
  course:"mern",
};
for(let key  in student){
  console.log(key, student[key] );
}
*/




/*let course=["htm","css","javascript"]
 course.forEach((course, index)=>{
  console.log(index,course);
 })*/

/*
  let student={
    name:"jayprakash",
    age:22,
    course:"mern stack"
  };
  for(let key in student){
    console.log(key, student[key]);
  }*/

/*
    const prototype={category:"general"};
    const record=Object.create(prototype)
    record.title="jayprakash pandey";
    for(const key in record){
      console.log(key, record[key]);
    }
      */

/*
    const word="india";

    for(let letter of word){
      console.log(letter);
    }
      */

/*

    const values=["a", "b"]
    values.forEach((value, index)=>console.log(index,value))
    for(const key in values) console.log(typeof key, key);

    for(const value of values) console.log(value);
*/



function countdown(n){
  if(n===100){
    console.log("done");
    return;
  }
  console.log(n);
  countdown(n+1)
}
countdown(10)






