const imprimirResultado = nota => {
    // if(typeof nota === 'number'){
        if(nota >= 7){
            console.log("Aprovado")
        }else {
            console.log("Reprovado")
        }
    // }else{
    //     console.log(`Tipo da variavel não é um numero`)
    // }
}

imprimirResultado('6.9')
imprimirResultado(8)
imprimirResultado('Epa!') //como JS é uma linguagem fracamente tipada, ele vai tentar comparar string e numero, e neste caso irá resolver para else, portanto é importante ficar ligado a possiveis bugs
