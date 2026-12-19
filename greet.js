let student  = {
    name:"sincere",
    greet: function(){
        console.log ("hello, my name is " + this.name);
    }
};
student.greet();