const http = require('http')

const getTurma = (letra) => {
    const url = `http://files.cod3r.com.br/curso-js/turma${letra.toUpperCase()}.json`
    return new Promise((resolve, reject) => {
        http.get(url, res => {
            let resultado = ''
    
            res.on('data', dados => {
                resultado += dados
            })
    
            res.on('end', () => {
                try {
                    resolve(JSON.parse(resultado))
                } catch (error) {
                    reject(error)
                }
            })
        })
        
    })
}

//Recurso ES8
//Objetivo de simplificar o uso de promises...

const obterAlunos = async () => {
    const ta = await getTurma('a')
    const tb = await getTurma('b')
    const tc = await getTurma('c')

    return [].concat(ta,tb, tc)
}

obterAlunos().then(console.log)