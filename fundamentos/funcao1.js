//Funcao sem retorno
const imprimirSoma = (a,b) => {
    console.log(a + b)
}

imprimirSoma(3,3)
imprimirSoma(3)//vai trazer um NaN, pois nao da pra somar numero + undefined
imprimirSoma(3,4,5,6,8,7)//nao importa a quantidade de parametros, vai pegar so os que satisfaz
imprimirSoma()//NaN

//Funcao com retorno
const soma = (a, b = 1) => {
    return a + b
}
console.log();
console.log(soma(2))//como teve um parametro default, nao trará NaN
console.log(soma(2,8))
console.log(soma())//NaN