const Promise=new Promise((resolve,reject)=>{
return true;
if (resolve) {
    console.log("Successfully Registed...");
    
}else{
    console.log("Unable to register...");
    
}
})
console.log(Promise);

Promise
.try(){
console.log("Futher Process");
}.catch(error){
    console.log(err.message);
    
}
