let nome = ' '

if(!!nome && nome.length > 1){
    console.log(`Seu nome é ${nome}`)
} else if(!!nome && nome.length <= 1) {
    console.log(`Nome digitado é inválido`)
} else {
    console.log('Seu nome não foi digitado')
}