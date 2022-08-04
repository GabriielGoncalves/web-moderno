function greeting(name){
    console.log('segundo')
    return `Olá ${name}`
}

function processUserInput(fn){
    console.log('primeiro')
    let nome = prompt('Digite seu nome')
    return nome
}

processUserInput(greeting)

//toda funcao que tiver outra como parametro, será uma funcao callback.
//uma callback sempre irá completar um serviço de uma função principal