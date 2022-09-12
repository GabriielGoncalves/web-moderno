// IIFE -> são funcoes que sao invocadas instantaneamente após a declaração
//Sao envolvidas por () e posteriormente aos parenteses já tem a chamada da funcao ()

(function(){
    console.log(2 + 3)
})()



const subtracao = (function sub(){
    console.log(2 - 3)
})()

subtracao //recebera o valor da funcao, que será a expressao resolvida