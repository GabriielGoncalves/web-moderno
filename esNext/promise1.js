const retornaPrimeiroElemento = arrayOuString => arrayOuString[0]

const retornaLetraMaiuscula = letra => letra.toUpperCase()


let p = new Promise(resolve => {
    resolve(['Ana', 'Bia', 'Daniel', 'Carlos'])
})

p
    .then(retornaPrimeiroElemento) //similar ao console.log na linha 16, como a funcao nao foi chamada - via () - e sim passada a referencia da funcao, o valor do then é passado pra funcao
    .then(retornaPrimeiroElemento)
    .then(retornaLetraMaiuscula)
    .then(console.log)