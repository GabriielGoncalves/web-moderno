const express = require('express')
const app = express()
const bodyParser = require('body-parser')
const usuarioApi = require('./api/usuario')
require('./api/produto')(app, 'com param')


app.use(bodyParser.json())//consegue converter json e incluir no req.body
app.use(bodyParser.text())
app.use(bodyParser.urlencoded({extended: true}))


app.post('/usuario', usuarioApi.salvar)
app.get('/usuario', usuarioApi.obter)

app.get('/clientes/:id', (req, res) => {
    res.send(req.params.id)
})

app.get('/queryString', (req, res) => {
    res.send(`${req.query.nome}`)
})

app.post('/corpo', (req, res) =>{
    res.send(req.body.nome)
})

app.listen(4000, () => {
    console.log('Rodando...')
})