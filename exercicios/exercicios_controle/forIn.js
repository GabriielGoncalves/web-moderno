let pessoa = {
    nome: 'Gabriel',
    idade: 23,
    sexo: 'M',
    endereco: {
        logradouro: 'Rua Cândida Maria da Silva',
        numero: 198,
        bairro: 'Mantiqueira',
        cidade: 'Belo Horizonte',
        estado: 'Minas Gerais'
    },
    estadoCivil: 'solteiro'
}

for (informacao in pessoa){
    console.log(pessoa[informacao])
}