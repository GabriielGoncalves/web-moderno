//Armazenando funcao em uma const
const imprimirSoma = function(a, b) { //isso é uma funcao anonima
    console.log(a + b)
}
imprimirSoma(1, 7)

//Armazenando funcao arrow em variavel
const arrowFunction = (a, b) => {
    return a + b
}
console.log(arrowFunction(1,2))

//retorno implicito
const soma = (a, b) => a + b
console.log(soma(10, 11))