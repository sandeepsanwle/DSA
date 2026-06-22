let n = 30;

function rightTriangle(n){
    
    let pattern = "";

    for(let i=0; i<n; i++){

        for(let j=0; j<=i; j++){
            pattern += " *";
        }

        pattern += "\n";
    }


    return pattern;
}

console.log(rightTriangle(n));