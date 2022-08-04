const funcs = []

for(let i = 0; i < 10; i++){
    funcs.push(()=>{
        console.log(i)
    })
}

//está envolvido o conceito de clousure, a função lembra como e onde ela foi definida, portanto, ela vai lembrar qual era o valor de i no momento que foi definida
funcs[1]()
funcs[9]()