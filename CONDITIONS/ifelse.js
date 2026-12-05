let isLoggedIn=true;

let role="user";

if(isLoggedIn){
  if(role==="admin"){
    console.log("welcome admin");
  }if(isLoggedIn){
    if(role==="user"){
  console.log("welcome user");
    }else{
      console.log("login user");
    }
  }
  }else{
    console.log("please logdin");
  }
