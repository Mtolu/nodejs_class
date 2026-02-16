const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function calculator() {
  rl.question("Enter the first number: ", (num1) => {
    rl.question("Enter an operator (+, -, *, /): ", (operator) => {
      rl.question("Enter the second number: ", (num2) => {
        let result;
        const number1 = parseFloat(num1);
        const number2 = parseFloat(num2);

        if (isNaN(number1) || isNaN(number2)) {
          console.log("Error: Please enter valid numbers.");
          rl.close();
          return;
        }

        switch (operator) {
          case "+":
            result = number1 + number2;
            break;
          case "-":
            result = number1 - number2;
            break;
          case "*":
            result = number1 * number2;
            break;
          case "/":
            if (number2 === 0) {
              console.log("Error: Division by zero is not allowed.");
              rl.close();
              return;
            }
            result = number1 / number2;
            break;
          default:
            console.log("Error: Invalid operator.");
            rl.close();
            return;
        }

        console.log(`The result is: ${result}`);
        rl.close();
      });
    });
  });
}

calculator();