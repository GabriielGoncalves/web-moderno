function funcionarOuNao(valor, chanceErro){
    return new Promise((resolve, reject) => {
        try{
            con.log('Epa')
            if(Math.random() < chanceErro){
                reject('Ocorreu um erro')
            }else {
                resolve(valor)
            }
        }catch(e){
            reject(e)
        }
    })
}

funcionarOuNao('Testando...', 0.1)
    .then(v => `Valor: ${v}`)
    .then(
        v => console.log(v),
        // erro => console.log(`Erro Esp.: ${erro}`)
    )
    .then(() => console.log('Quase fim!'))
    .catch(e => console.log(`Erro Geral: ${e}`))
    .then(() => console.log('Fim!'))