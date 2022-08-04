//Extrair notas impares

const notas = [ 7, 8, 9, 10, 50, 56, 29]

//Sem callback
const notasImpares1 = []

for(let i in notas){// for in percorre cada elemento do array, em cada iteração salvando no i o valor do indice do elemento
    if(notas[i] % 2 !== 0){
        notasImpares1.push(notas[i])
    }
}
console.log(notasImpares1);

//Com callback

const notasImpares2 = notas.filter(function(nota){
    return nota % 2 !== 0
}) 
console.log(notasImpares2)

const notasImpares3 = notas.filter(nota => nota % 2 !== 0)
console.log(notasImpares3)

//Funcao filter recebe um callback(outra funcao), e essa callback tem que retornar true ou falso para que algum elemento seja alocado no novo array
