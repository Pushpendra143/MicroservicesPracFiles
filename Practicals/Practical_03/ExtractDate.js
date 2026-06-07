let date_ob = new Date();

// current date
// adjust 0 before single digit date
let date = ("0" + date_ob.getDate()).slice(-2);

// current month
let month = ("0" + (date_ob.getMonth()+1)).slice(-2);

// current year
let year = date_ob.getFullYear();

// current hours
let hours = date_ob.getHours();

// current minutes
let minutes = date_ob.getMinutes();

// current seconds
let seconds = date_ob.getSeconds();

// prints date in YYYY-MM-DD format
console.log(year + "-" + month + "-" + date);

// prints date & time in YYYY-MM-DD HH:MM:SS format
console.log(year + "-" + month + "-" + date + " " + hours + ":" + minutes + ":" + seconds);

// prints time in HH:MM format
console.log(hours + ":" + minutes);

///////.slice(-2): The .slice() method is used to extract a portion of a string. In this case, (-2) indicates that we want to extract the last two characters from the resulting string.
//  This is helpful because if the month is a single-digit month (e.g., January to September), it will add a leading zero (e.g., '01' to '09'). 
// If the month is a double-digit month (e.g., October to December), it won't add any extra leading zeros.