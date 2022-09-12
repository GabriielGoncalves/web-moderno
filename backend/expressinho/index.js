const express = require('express')
const app = express()
const saudacao = require('./saudacaoMid')

app.use('/saudacao', saudacao('Gabriel'))

app.use('/', (req, res, next) =>{
    console.log('antes')
    next()
})

app.get('/home', (req, res)=> {
    let objeto = {
        data:{
            name: 'Gabriel', 
            sobrenome: 'Gonçalves',
            idade: 23
        },
        status: 200
    }
    res.json(objeto.data.name)
    // res.json({
    //     name: 'Gabriel', 
    //     sobrenome: 'Gonçalves',
    //     idade: 23
    // })
    
    //res.send(<h1>'oi'</h1>)
})

app.use('/', (req, res) =>{
    console.log('durante')
    res.send('oi')
})

app.listen(3000, () => {
    console.log('Servidor em execução...')
})