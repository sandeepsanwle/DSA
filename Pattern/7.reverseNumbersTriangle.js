let n = 8;

function increasingNumbersTriangle(n){
    let pattern = "";

    for(let i=1; i<=n; i++){

        for(let j=1; j<=n-i; j++){
            pattern += j;
        }

        pattern += '\n';

    }

    return pattern;
}

console.log(increasingNumbersTriangle(n))