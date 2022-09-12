//Elabore uma função que receba um array de numeros e retorne um array que tenha todos os numeros que são pares e que também tenham indices pares

const retornaParesDeIndicePar = array => {
    const newArray = [];
    let first = true;

    for(let i = 0; i <= array.length; i++){
        if(first && array[i] % 2 == 0){
            newArray.push(array[i])
            first = false
            continue;
        } else if(array[i] % 2 == 0){
            if(i % 2 == 0){
                newArray[i] = array[i]
            }else {
                newArray[i - 1] = array[i]
            }
        }
    }

    newArray.forEach((element, indice) => {
        console.log(`indice: ${indice} do elemento ${element}`)
    });
    return newArray;
}


console.log(retornaParesDeIndicePar([1,2,2,3,4,5,6,7,8,9,10]))
