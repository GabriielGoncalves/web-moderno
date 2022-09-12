//function declaration - funcao com nome e nao salva em variavel
function soma(x,y) {
    return x + y
}
console.log(soma(3,4))

//Functions declarations são declaradas na primeira do codigo, similar ao hoisting que acontece com as declarações de variaveis com var


//Function expression - funcoes anonimas/arrows
const sub = function(x,y){
    return x - y
}
console.log(sub(3,4))

//Named Function Expression
const mult = function mult(x,y){
    return x * y
}
console.log(mult(3,4))

//As function expression e named function expression, nao acontece hoisting