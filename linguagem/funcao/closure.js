//Closure é o escopo criado quando uma função é declarada
//Esse escopo permite a funcao acessar e manipular variaveis externas a funcao]

const x = 'global'

function fora(){
    const x = 'local'
    function dentro(){
        return x 
    }
    return dentro //retornei a funcao sem executa-la
}

const minhaFuncao = fora() //executei a funcao fora e nao executei a dentro, apenas retornou
console.log(minhaFuncao()) //executando a funcao dentro


//a funcao fora retorna uma funcao que terá que ser executada, portanto teria 3 formas:
//1 - clg(fora()()) executa as duas funcoes
//2 - const minhaF = fora()() -> clg(minhaF) -> sem executar, pois ja armazenou os dois resultados
//3 - ou colocar o retorno da linha 11 ja chamando a funcao ()