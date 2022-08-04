const pessoa = {
    nome: "Gabriel",
    idade: 23,
    estadoCivil: "namorando",
    endereco:{
        logradouro: "Rua Cândida Maria da Silva",
        numero: 198,
        bairro: "Mantiqueira",
        estado: "Minas Gerais",
        cidade: "Belo Horizonte"
    }
}

const {nome, idade, estadoCivil, endereco:{logradouro, numero, bairro, estado, cidade}} = pessoa

console.log(`Nome: ${nome}
Idade: ${idade}
Estado civil: ${estadoCivil},
Endereço: ${logradouro} ${numero}, ${bairro}, ${cidade} - ${estado}. `)