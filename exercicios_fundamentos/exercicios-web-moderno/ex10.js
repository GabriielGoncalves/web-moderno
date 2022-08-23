//Elabore uma função que receba um numero como parametro e retorne uma string com o simbolo '+' na quantidade especificadas no parametro

const simbolo = (numero) => {
    let retorno =''
    for(let i = 0; i < numero; i++){
        retorno += '+'
    }
    return retorno;
}
console.log(simbolo(10))