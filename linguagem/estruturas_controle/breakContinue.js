//A palavra reservada break, faz com que aborta por completo a iteração, com base em uma condição - exemplo na linha 6. Com o continue, vamos apenas pular para próxima iteração, fazendo com que não saimos do bloco em questão

let nums = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ]

for (index in nums){
    if(index == 5){
        break //sai da estrutura quando o indice for 50
    }
    console.log(`${index} = ${nums[index]}`)
}

console.log()

for (indice in nums){
    if(indice == 5){
        continue // pula pra proxima iteração quando for indice = 5, sem sair do laço for
    }
    console.log(`${indice} = ${nums[indice]}`)
}

//break encerra a repetição quando a condição é satisfeira
//continue pula pra proxima iteração da repetição