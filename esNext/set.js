//nao indexado
//nao aceita repetição

const times = new Set()
times.add('Cruzeiro')
times.add('Frangas').add('Mequinha').add('São Paulo')
times.add('Internacional')
times.add('Grêmio')
times.add('Cruzeiro')

console.log(times)
console.log(times.size)//ver o tamanho
console.log(times.has('cruzeiro'))//case sensitive, maiusculas e minisculas importam
console.log(times.has('Cruzeiro'))
console.log(times.has('Atletico'))
console.log(times.delete('Frangas'))
console.log(times.has('Frangas'))


const nomes = ['Hellen', 'Raissa', 'Dayane', 'Gabriel', 'Klaus', 'Vitor', 'Gabriel']

const nomesSet =  new Set(nomes)

console.log(nomesSet)