Array.prototype.filter2 = function(callback) {
    let newArray = []
    for(let i =0; i < this.length; i++){
        if(callback(this[i], i, this)){
            newArray.push(this[i])
        }
    }
    return newArray
}
const produtos = [
    {nome: 'Notebook', preco: 2499, fragil: true},
    {nome: 'Ipad Pro', preco: 4199, fragil: true},
    {nome: 'Copo de Vidro', preco: 512.49, fragil: true},
    {nome: 'Copo de Plástico', preco: 18.99, fragil: false}
]

const produtosCaros = produtos.filter2(p => {
    return p.preco >= 2499
})
console.log(produtosCaros)

const caros = p => p.preco >= 500
const fragil = p => p.fragil

const carosFrageis = produtos.filter2(caros).filter2(fragil)
console.log(carosFrageis)