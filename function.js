// a function a bigger version of variables: a function is a resuable block of code that we can call antime
// Normal function
// function add(){
// let a = 30;
//let b = 40;
//console.log(a +b)
//}

//functions with parametera: Arguments
/*
function add(a, b){
    console.log(a+b);
}

add (20, 50);
*/

// returen output (return value)
/*
function add(a, b, c){
    return a + b + c
}

let result = add(30, 40, 20);
console.log(result);
*/
// function expression
/*
const add = function(){
    console.log(2 + 3);
}

function add(){
    console.log(2 + 3);
}
add()
*/

// Arrow function
/*
const add = (a, e, r) =>{
    console.log(1 + 2)
}
*/
/*
function add(a, b){
    return a + b;
}

const add = (a, b) =>{
    return a + b;
}

const add = (a,b) => a + b;

if (2 > 1){
    return "Yes";
}

if (2 > 1) return "Yes";

*/

// def.  (2 > 1?) return Yes : return No

// Default parameters
/*
function yourName(name = "Olamide"){
    console.log(name)
}

yourName("")
*/
function generateStaffId(prefix = "ID", n = Math.random){
    console.log(`${prefix}-${n}`);
}

generateStaffId("VAL-MERO", n = Math.random());