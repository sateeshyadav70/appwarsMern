/*let number=2;

for(let i=1; i<=10; i++){
  console.log(`${number}* ${i}=${number*i}`);
}*/

/*
for (let i=100; i>=1; i--){
  console.log(i);
}
  */


/*
const n=10;
 let total=0;
 for(let i=1; i<=n; i++){
  total+=i;
 }
 console.log(total);*/

 function sum(n){
  if(n===0){
    return 0;
  }
  return n+sum(n-1);
 }
 console.log(sum(5));