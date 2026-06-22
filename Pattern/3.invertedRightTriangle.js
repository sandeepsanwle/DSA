let n=5;

function invertedRightTriangle(n){
    let Pattern = "";
    
    for(let i=0; i<n; i++){

        for(let j=n-i; j>0; j--){

            Pattern += " *";

        }

        Pattern += "\n";
    }

    return Pattern;
}

console.log(invertedRightTriangle(n));