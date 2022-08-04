const bodyParser = require('body-parser')
const express = require('express')
const app = express()
const banco = require('./bancoDeDados')

const porta = 3003 //porta nada mais é do que um processo que vai atender a requisição

app.use(bodyParser.text())
app.use(bodyParser.urlencoded({extended: true}))
app.use(bodyParser.json())

app.get('/produtos', (req, res, next) => {
    res.send(banco.getProdutos())
})

app.get('/produtos/:id', (req, res, next) => {
    res.send(banco.getProduto(req.params.id)) 
})

app.post('/produtos', (req, res, next) => {
    const produto = {
        name: req.body.nome,
        preco: req.body.preco
    }
    res.send(banco.salvarProduto(produto)) //Converte obj para JSON
})

app.put('/produtos/:id', (req, res, next) => {
    const produto = {
        id: req.parama.id,
        name: req.body.nome,
        preco: req.body.preco
    }
    res.send(banco.salvarProduto(produto)) //Converte obj para JSON
})

app.delete('/produtos/:id', (req, res, next) =>{
    res.send(banco.deletarProduto(req.params.id))
})

app.listen(porta, () => {
    console.log('Servidor rodando')
})