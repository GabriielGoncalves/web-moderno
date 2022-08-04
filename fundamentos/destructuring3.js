function random({min = 0, max = 1000}){// importante salientar que nos parametros da funcao tem um operador destructuring, pois o objeto é definido por chave/valor, mas nao tem simbolo de atribuição ' = ', e sim e simbolo ' : '
    const valor = Math.random() * (max - min) + min
    return Math.floor(valor)
}

const obj = {max: 50, min: 40}
console.log(random(obj))
console.log(random({min: 955}))
console.log(random({}))//vai seguir os parametros padroes
// console.log(random()) //aqui vai dar erro, pois nao conseguirá ler min e max de undefined