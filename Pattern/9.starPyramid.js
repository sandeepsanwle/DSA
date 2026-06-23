let n = 5;

function starPyramid(){
    let pattern = "";
    let count = 1;

    for(let i=1; i<=n; i++){
       
        //space
        for(let space=1; space<=n-i; space++){
            pattern += " ";
        }

        //pattern
        for(let j=1; j<=(2*i-1); j++){
            pattern += "*";
        }
        

        pattern += '\n';

    }

    return pattern;
}

console.log(starPyramid(n));