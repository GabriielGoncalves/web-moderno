const tecnologias = new Map()

tecnologias.set('react', {framework: false})
tecnologias.set('angular', {framework: true})

console.log(tecnologias.react) //nao pode acessar desta forma
console.log(tecnologias.get('react'))//dessa forma ja poderia acessar via objeto o framework

const chavesVariadas = new Map([
    [function(){}, 'Função'],
    [{}, 'Objeto'],
    [123, 'Numero']
])

chavesVariadas.forEach((vl, ch) => {
    console.log(vl, ch)
})

console.log(chavesVariadas.has(123))//verifica se existe essa chave
chavesVariadas.delete(123) // retorna v ou f
console.log(chavesVariadas.has(123))
console.log(chavesVariadas.size)

chavesVariadas.set(123, 'a')
chavesVariadas.set(123, 'b')//chaves nao podem ser iguais, portanto será sempre sobrescrito
console.log(chavesVariadas)