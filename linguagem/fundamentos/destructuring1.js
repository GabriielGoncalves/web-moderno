//novo recurso ES2015
const pessoa = {
    nome: "Hellen",
    idade: 27,
    endereco:{
        logradouro: "ABC",
        numero: 1000
    }
}

const {nome, idade} = pessoa
console.log(nome, idade,'\n')

const {nome: nomezinho, idade: idadezinha} = pessoa
console.log(nomezinho,idadezinha)

const {sobrenome} = pessoa //como sobrenome nao existe em pessoa, retorna undefined  
console.log(sobrenome)

const { endereco : {logradouro, numero} } = pessoa
console.log(logradouro, numero)