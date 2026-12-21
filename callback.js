function greet(name,callback){
    console.log ("hhello "+ name);
    callback();
}

function finish(){
    console.log("welcome");
}
greet("john",finish);