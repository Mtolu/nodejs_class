// if statement
// switch case statement

// if, if else, if else if.


//if(expression){
  //  code to be executed if expression is true;
//}

//let age = 16;
//if (age < 18) {
//    console.log("You are a minor");
//} else {
  //  console.log("You are an adult");
//}

//let score = 90;

//if (score >= 90){
  //  console.log("Grade A")    
//}else if (score >= 70){
//    console.log("Grade B")
//}else if (score >=50){
  //  console.log("Grade C")
//}else {
  //  console.log("Grade F")
//}

// if a given number is even or odd

//let anyNumber = 7;
//let remainder = anyNumber % 2;
//if (remainder === 0 && !Number.isInteger(remainder)) {
  //  console.log(`${anyNumber} is an even number`);
//} else {
  //  console.log(`${anyNumber} is an odd number`);
//}
// Nested If
//if(condition){
    //if(condition2){

 //   }else{

 //   }
 // }else{

 // }
// check age and nationality
let age = 18;
let country = "Nigeria";

if (age >= 18){
    if (country === "Nigeria"){
        console.log("You can vote in Nigeria");
    } else {
        console.log("You must register in Nigeria");        
    } 
  } else  {
        console.log("You are too young to vote");    
  } if ( age === 17) {
      console.log("You need your parent permmission to vote");
  }
        



