function sayHi() {
    console.log("Hi!");
}
sayHi();
sayHi();

function greet(name){
    console.log(`Hello ${name}!`);
}

greet("Vlad");
greet("Nate");
greet();

function checkGrade(score){
    if (score >= 90){
        console.log(`Score ${score}: A`);
    } else if (score >= 80){
        console.log(`Score ${score}: B`);
    } else if (score >= 70){
        console.log(`Score ${score}: C`);
    } else {
        console.log(`Score ${score}: F`);
    }
}
checkGrade(95);
checkGrade(85);
checkGrade(76);
checkGrade(40);
checkGrade(90);