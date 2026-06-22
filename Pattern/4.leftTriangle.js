let n=5;

function leftTriangle(n){
    let Pattern = "";
    

    for(let i=1; i<=n; i++){

        //space
       for(let s=1; s<=n-i; s++){
            Pattern += " "; 
        }

        //pattern
        for(let j=1; j<=i; j++){
            Pattern += "*";
        }

        Pattern += "\n";
    }

    return Pattern;
}

console.log(leftTriangle(n));