let n = 5;

function countingPattern(){
    let pattern = "";
    let count = 1;

    for(let i=1; i<=n; i++){

        for(let j=1; j<=i; j++){
            pattern += " " + count;
            count++;
        }

        pattern += '\n';

    }

    return pattern;
}

console.log(countingPattern(n));