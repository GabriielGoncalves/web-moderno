const alunos = [
    {nome: 'João', nota: 7.3, bolsista: true},
    {nome: 'Maria', nota: 9.2, bolsista: false},
    {nome: 'Pedro', nota: 9.8, bolsista: true},
    {nome: 'Ana', nota: 8.7, bolsista: false},
]

//Desafio 1: Todos os alunos são bolsistas

const todosBolsistas = alunos.map(a => a.bolsista)
                             .reduce((acc, valorAtual) => {
                                return acc && valorAtual
                             })
console.log(todosBolsistas)

//Desafio 2: Algum bolsista
const algumBolsista = alunos.map(a => a.bolsista).reduce((acc, valorAtual) => {
    return acc || valorAtual
})
console.log(algumBolsista)