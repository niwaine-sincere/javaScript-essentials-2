try{
    let result = 10 /0;
    console.log(result);

    throw new Error("something went wrong");
}
catch (error){
    console.log(error.message);

}
finally{
    console.log("program completed");
}