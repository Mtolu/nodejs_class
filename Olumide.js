const readline = require('readline');

//create interface for input/output
const rl = readline.createInterface({
    input : process.stdin,
    output : process.stdout
});

// Ask a question and handle the response

rl.question('What is your name? ' , (name) => {
    console.log(`Hello ${name}, welcome to NodeJS!`);
    
    
        
            //close the interface when done
     rl.close();
     
}); 

