const funcs = []

for(var i = 0; i < 10; i++){
    funcs.push( () => {
        console.log(i)
    })
}
 //como o i nao tem escopo de bloco, ele vai passar o valor de i para as funções e no momento da chamada i sera 10
funcs[1]()
funcs[9]()