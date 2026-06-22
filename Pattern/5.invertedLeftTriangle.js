let n = 28;

function invertedLeftTriangle(n){
    let pattern = "";
     
    for(let i=1; i<=n; i++){

        //spaces
        for(let space=1; space<=i; space++){

            pattern += " ";

        }


        //pattern
        for(let j=n; j>=i; j--){

            pattern += "*";
        }

        pattern += '\n';

    }

    return pattern;
}


console.log(invertedLeftTriangle(n))