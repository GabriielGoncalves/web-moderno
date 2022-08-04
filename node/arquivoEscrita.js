const fs = require('fs')

fs.writeFile(__dirname + '/arquivoGerado.json', JSON.stringify({
    nome: 'Celular',
    preco: 1500.95
}), (error) => {
    console.log(error || 'Arquivo salvo com sucesso!')
})