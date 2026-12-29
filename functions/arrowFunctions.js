/*function greet(){
  console.log("hello");

}
greet()*/






const greet=()=>{
  console.log("welcome");
};
greet()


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



/*function greet(name, callback){
  console.log(`HELLO ${name}`);
  callback()
}

function sayBye(){
  console.log("Goodebye!");
}
greet("GRURPAL", sayBye)
*/

/*function takeOrder(){
  console.log("1.oder confirm");
}
function prepareOrder(){
  console.log("2.your order is processing");
}
function oderDelever(){
  console.log("3. your oder is delevered");
}

takeOrder()
prepareOrder()
oderDelever()
*/


/*
console.log("1. confirm your order ");

console.log("2.your order is proceessing");

console.log("3.your order is deleverd");*/

/*
console.log("1.your ticked request is accepted");
setTimeout(()=>{
  console.log("2. your ticket is confirm ");
}, 10000)

console.log("3. train is on the way ");*/


/*function sayBye(){
  console.log("bye");
}
function greetUser(name, callbackFunction){
  console.log("good morning"+name);
  callbackFunction()
}
greetUser("grupal", sayBye);*/


/*function createMultiplier(x){
  return function(y){
    return x*y
  };
}

const double=createMultiplier(2)
console.log(double(5));*/
/*
let number=[1,2,3,4,5]
let square=number.map((num,index)=>{
  return{
    index:index, squareValue:num*num
  }
})
console.log(square);*/


/*const scores=[10,20,30,40,50];
const passed=scores.filter(score=>score>=30);
console.log(passed);

*/

/*
const product=[
  {name:"laptop", price:650, inStock:true},
  {name:"keyboard", price:2500, inStock:true},
  {name:"usb-cable", price:300, inStock:false},
  {name:"laptop-stand", price:850, inStock:true},
  {name:"webcam", price:1500, inStock:false}
]

const affordableAvailableProduct=product.filter((item)=>{
  return item.inStock===true && item.price>1000;
})
console.log(affordableAvailableProduct);*/

/*const value=[5,10,20];
const sum=value.reduce((total, n)=>total+n,1);
console.log(sum);*/


/*const cart=[
  {item:"T-shirt", price:500},
  {item:"jeans",price:1200},
  {item:"shoes", price:2000}
]

const totalBill=cart.reduce((total,currentItem)=>{
  return total + currentItem.price;

}, 0)
console.log("totalBill"+totalBill);*/


/*
function add(a,b){
  return a+b;
}
console.log(add(10,20));
console.log(add(10,20));*/


/*function calculateGstPrice(price){
  return price*0.18
}
console.log(calculateGstPrice(100));
console.log(calculateGstPrice(100));*/


/*const cart=["Book", "pen"];

function addItemPure(currentCart,newItem){
  return [...currentCart, newItem]
}
const updateCart=addItemPure(cart,"pencil");
console.log(cart);
console.log(updateCart);

*/


/*const cart=["Book", "pen"];

function addItemImpure(newItem){

  cart.push(newItem);
  return cart;

}
addItemImpure("pencile");
console.log(cart);
*/


/*let total=0;

function addToTotal(amount){
  total +=amount;

  return total;

}

console.log(addToTotal(100));
console.log(addToTotal(100));
console.log(addToTotal(200));
*/

/*
let totalBill=0;

let purchasedItems=[];

const itemPrice=500;

function addTotalBill(producName){
purchasedItems.push(producName);

totalBill +=itemPrice;

return `pruduct: ${purchasedItems.join(" ,")} | totalBill:${totalBill}`;


}

addTotalBill("T-shirt")
addTotalBill("cap")
console.log(addTotalBill("jeans"));*/


/*const root="outside";
function read(){
  const local="inside";
  if(true){
    const block="block";
    console.log(root,local,block);
  }
}
read()*/


/*function outer(){
  let name="jayprakash";

  function inner(){
    console.log("hello" +name);
  }
  inner()
}
outer()*/

/*
function makeCounter(){
  let count=0;
  return ()=> ++count;
}
const first=makeCounter();
const second=makeCounter()
const third=makeCounter()
console.log(first(),first(),first(),second(),second(),third());*/

/*

function calculateTotal(price,quantity){
  const total=price*quantity
  return total
}
const bill=calculateTotal(500,2)*/

/*
function outer(){
 let  name="sateesh"


  function inner(){
    console.log(name);

  }
  return inner
}
const result=outer();
result()*/
/*

function createCounter(){
  let count=0;


  return function(){
    count++;
    return count 
  }
};
const counter=createCounter()

console.log(counter());
console.log(counter());*/



function proccessUseer(name, callback){
  console.log("processing user", name);
  callback(name)
}
function welcome(name){
  console.log(`welcome ${name}`);
}
proccessUseer("sateesh",welcome)