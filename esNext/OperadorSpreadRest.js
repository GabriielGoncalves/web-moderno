//Operador '...' rest(juntar)/spread(espalhar)

//Usar rest com parametro de funcao
function soma(...numeros){
    let total = 0
    for (numero in numeros){
        total += numeros[numero]
    }
    return total
}

console.log(soma(1,2,3,4,20))

//Spread com objeto/array

const funcionario = {nome: 'Gabriel', salario: 5899.88}
const clone = {ativo: true, ...funcionario}
console.log(clone)

const grupoA = ['João', 'Pedro', 'Gloria']
const grupoFinal = ['Maria', ...grupoA, 'Rafaela']
console.log(grupoFinal)