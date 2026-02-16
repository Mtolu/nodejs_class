// DOM Document object model
// It gives access to HTML ans CSS elements

// Selecting Elements
 //document.getElementById()
 //document.getElementsByClassName()
 //document.getElementsByTagName()
 //document.querySelector() - return the first matching element
 //document.querySelectorAll()- return all matching elements

 let input_weight = document.getElementById("weight");
 let input_height = document.getElementById("height");
 let result = document.getElementById("result");
 let btnCaculate = document.getElementById("btnCaculate");

 // bmi = weight * height ** 2
 //const bmi = input_weight.value /(input_height.value ** 2)
 //result.textContent = bmi.toFixed(2);

 btnCaculate.addEventListener("click", function(){
    const bmi = input_weight.value /((input_height.value /100) ** 2)
    result.textContent = `Your Body Mass Index is ${bmi.toFixed(2)}`;
 });

 

