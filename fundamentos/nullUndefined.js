let valor //variavel ainda nao foi inicializada
console.log(valor)

valor = null //ausencia de valor
console.log(valor)

const produto = {}
console.log(produto.preco)//variavel inexistente
console.log(produto);

produto.preco = 2.30
console.log(produto)

produto.preco = undefined//evitar atribuir undefined
console.log(!!produto.preco)
// delete produto.preco
console.log(produto)

produto.preco = null //sem preço
console.log(produto);