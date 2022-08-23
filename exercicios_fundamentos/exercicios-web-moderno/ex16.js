//A fim de manter o calendario anual ajustado com o movimento de translação da Terra, criou-se os anos bissextos, que têm 366 dias em vez dos 365 presentes nos anos "normais".
//Para determinar se um ano é bissexto, é necessario saber se ele é multiplo de 4. Não pode ser multiplo de 100, exceto se for de 400 também.
//Com isso em mente, crie uma função, desenvolva uma função que recebe um numero correspondente a um ano e retorne se ele é bissexto ou não.

const isBissexto = ano => {
    if(ano % 4 == 0 && ano % 100 == 0 && !(ano % 400 == 0)){
        return false
    } else {
        return true
    }
}

console.log(isBissexto(2100))