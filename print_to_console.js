//console.log("This will appear in the console");

let age = 17;
let country = 'Nigeria';

if (age >= 18) {
    if (country === 'Nigeria') {
        console.log('You can vote in Nigeria');
    } else {
        console.log('You must register in Nigeria');
    }
} else { // This 'else' handles all cases where age < 18
    console.log('You are too young to vote');
}
if (age === 17){
    console.log('You need your parent permmission to vote')
}