function calcPay(hours, rate) {
    return hours * rate;
}
function isGoodShift(pay) {
    if (pay >= 200) {
        return true;
    } else {
        return false;
    }
}

function reportShift(hours, rate) {
    const pay = calcPay(hours, rate);
    if (isGoodShift(pay)) {
        console.log(`${hours} hours: $${pay}`)
        console.log("Good shift!");
    } else {
        console.log(`${hours} hours: $${pay}`)
        console.log("Short shift");
    }
}

reportShift(6, 25);
reportShift(9, 25);
