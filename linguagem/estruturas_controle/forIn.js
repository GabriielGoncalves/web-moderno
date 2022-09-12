//A estrutura for in itera sobre os indices/atributos de um array/objeto, portanto para acessarmos, sempre trabalharemos com a variavel que está definida dentro do for in.


//OBS: Importante definimos a variavel dentro do for com let, para nao ficar disponivel para fora do bloco

const notas = [2,4,6,8,10]

for(let index in notas){
    console.log(notas[index])
}
console.log();

const pessoa = {
    nome: "Gabriel"
}

for(let atributo in pessoa){
    console.log(pessoa[atributo])
}