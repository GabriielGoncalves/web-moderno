//let tem escopo global, de funcao e de bloco, portanto se a variavel for definida dentro um bloco qualquer(funcao ou nao), ela so vai ser acessada ali, se a variavel nao existir ali, ela vai procurar em outros locais, nos blocos acima
//uma variavel criada dentro de um bloco qualquer, sem ser de função, jamais irá alterar o valor de uma variavel global - definida fora de bloco ou funcao

let teste = 1

{
    let teste = 2
    console.log(teste)
}

console.log(teste)

function testando(){
    let teste = 100
    console.log(teste)
}
testando()

console.log(teste)

//cada variavel teste tem seu valor especifico, pois estão em contextos diferentes