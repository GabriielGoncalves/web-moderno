// Crie uma função que irá receber dois valores, o dividendo e o divisor. A função deverá imprimir o resultado
// e o resto da divisão destes dois valores.

const divisao = (dividendo, divisor) => {
    const resultado = dividendo %  divisor == 0 ?
        `Resultado = ${dividendo / divisor}.\nResto = ${dividendo % divisor}` 
        :
        `Resultado = ${(dividendo / divisor).toFixed(3)}. Resto = ${dividendo % divisor}`

    return resultado    
}

console.log(divisao(10, 5))