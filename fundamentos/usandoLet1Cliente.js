const teste = require('./usandoLet1')

console.log(teste.numero) // as variaveis foram definidas com o mesmo nome, mas o que é exportado é apenas o que ta escopo mais generico, pois let tem escopo de bloco, de função e o escopo global