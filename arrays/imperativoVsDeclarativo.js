const alunos = [
    {nome: 'Gabriel', nota: 10},
    {nome: 'Hellen', nota: 9.5}
]

//Imperativo deixa todos os passos explicitos
let total1 = 0
for(let i = 0; i < alunos.length; i++){
    total1 += alunos[i].nota
}
console.log(total1 / alunos.length)

//Declarativo não se importa para como tem que ser feito, mas fala o que tem que ser feito

const getNota = aluno => aluno.nota
const soma = (total, valor) => total + valor

const total2 = alunos.map(getNota).reduce(soma)
console.log(total2 / alunos.length)