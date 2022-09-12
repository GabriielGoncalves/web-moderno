const objeto = {
    nome: 'Gabriel',
    idade: 23,
    estadoCivil: 'solteiro',
    endereco: {
        logradouro: 'Candida Maria da Silva',
        numero: 198,
        bairro: 'Mantiqueira',
        cidade: 'Belo Horizonte',
        estado: 'Minas Gerais'
    },
    filiacao:{
        pai: 'Ronaldo Novais Quirino',
        mae: 'Nelma Gonçalves dos Santos'
    }
}

const { nome: nomeD, idade: idadeD } = objeto
console.log(nomeD, idadeD);