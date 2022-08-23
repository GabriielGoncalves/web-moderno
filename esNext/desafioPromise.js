const fs = require('fs')
const path = require('path')

const leituraArquivo = (nomeArquivo) => {
    const caminho = path.join(__dirname, nomeArquivo)
    console.log(caminho)
    
    return new Promise((resolve, reject)=>{
        fs.readFile(caminho, 'utf-8', (error, conteudo) => {
            if(error){
                reject(error)
            }else {
                resolve(conteudo)
            }
        })
    })
}

leituraArquivo('dados.txt')
    .then(arquivo => console.log(arquivo))
    .catch(e => console.log('Erro:', e))