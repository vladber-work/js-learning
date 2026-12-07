/*function add(a, b) {
    return a + b;
}

const result = add(2, 3);
console.log(result);
console.log(result * 10);

function addAndPrint(a, b){
    console.log(a + b);
}

const result2 = addAndPrint(2, 3);
console.log(result2);*/

function getGrade(score){
    if (score >=90){
        return "A";
    }
    if (score >=80){
        return "B";
    }
    if (score >=70){
        return "C";
    }
    if (score <70){
        return "F";
    }
}

const score = 85;
const result3 = getGrade(score);
console.log(`Score ${score}: ${result3}`);

if (getGrade(95) === "A"){
    console.log("Excellent!")
}