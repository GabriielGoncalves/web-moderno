//01) Crie uma função que dado dois valores (passados como parâmetros) mostre no console a soma, subtração,
//multiplicação e divisão desses valores.

const operacoesAritmeticas = (x, y) => {
    console.log(
` Soma = ${x+y}
 Subtracao = ${x - y}
 Multiplicação = ${x * y}
 Divisão = ${x / y}`)
}

operacoesAritmeticas(3, 2)