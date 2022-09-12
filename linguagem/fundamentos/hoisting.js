//A definição da palavra hoisting é: içamento ou elevação. Hoisting nas variavéis acontece APENAS com a declaração com VAR. Acontece que no momento que ele vai executar, ele lê todas as variaveis com var primeiro, cria as mesmas e depois executa o programa definitivamente, portanto se alguma variavel tentar ser acessada antes da atribuição, retornada UNDEFINED

console.log(a)

var a = 2