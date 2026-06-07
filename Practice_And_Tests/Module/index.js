function add(a, b) {
    console.log("Adding Numbers fun created by Pushpendra:" + (a + b));
    // return(a+b);
}

function sub(a, b) {
    console.log("Subtracting Numbers fun created by Pushpendra:" + (a - b));
    // return(a-b);
}

function currentDateTime(a, b) {
    console.log("Current Date created by Pushpendra is :" + (Date ()));
    // return date();
}
function sub(a, b) {
    console.log("Multiply Numbers fun created by Pushpendra:" + (a*b));
    // return(a*b);
}
module.exports = {
    add,
    sub,
    currentDateTime
}