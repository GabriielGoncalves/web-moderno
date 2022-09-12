//Crie uma função que receba dois números e retorne se o primeiro é maior ou igual ao segundo

const maiorOuIgual = (numero1, numero2) => {
    if(typeof numero1 != typeof numero2) return false

    return numero1 >= numero2
}

console.log(maiorOuIgual(6,5))