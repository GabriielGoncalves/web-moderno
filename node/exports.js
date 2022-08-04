console.log(module.exports) //objeto que sempre será exportado e está vazio
console.log(module.exports === this && module.exports === exports) //pois this e exports apontam para o mesmo endereço de memoria do module.exports

this.a = 1
exports.b = 2
module.exports.c = 3

exports = null //alteramos o endereço de memoria do exports o que nao impacta no module.exports
console.log(module.exports)

exports = {
    nome: 'Teste'
}//atribuimos um outro objeto ao exports o que tb nao impacta
console.log('nn',module.exports)
this.d = 1
console.log(this)
module.exports = {publico: true}