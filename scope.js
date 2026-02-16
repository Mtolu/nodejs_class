//  scope in javascript
//  Determine the accessibility or visibility


//  Global Scope
let globalVar = "I am a global Variable"

if (true){
    console.log(globalVar);

}

function testGlobalScope(){
    console.log(globalVar);   

}

//  Function Scope (Local Scope)

function localScopeExample(){
    let locaöVar = "I am a local Variable";
    console.log(localVar);
}

localVar;


// Block Scope
// let and const
// variables declared or created or instantiated

if (true){
    let blockVar = "I am a block-scoped variable"

}

blockVar