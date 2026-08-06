async function Eventdetails() {
    const details=await new Promise((resolve, reject) => {
        if (resolve) {
console.log("Data event properly....");

        } else {
          console.log("Not found....");
            
        }
    })
}
Eventdetails()