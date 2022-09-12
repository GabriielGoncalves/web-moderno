//Crie uma função que receba um array de elementos e retorne um array somente com os números presentes no array recebido como parametro

const retornaNums = array => {
    const newArray = array.filter((element, indice, array) => {
        return typeof element == 'number'
    })
    return newArray
}

//Dentro da função filter, mesmo que tenha retorno, ele retorna undefined. Portanto é necessario retornar o array depois da função

console.log(retornaNums(['1','2','3',4]))