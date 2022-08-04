console.log(this === global) // fora da funcao aponta para module.exports
console.log(this === module) 

console.log(this === exports) //true, os dois apontam para module.exports
console.log(this === module.exports)

console.log();
function logThis(){
    console.log('Dentro de funcao...')
    console.log(this === module.exports)
    console.log(this === exports)
    console.log(this === global)

    this.perigo = '....'
}

this.perigo = '....'

//fora da função, perigo estará sendo exportado, dentro da função estará sendo adicionado no objeto global
logThis()


const arr = () => {
    console.log();
    console.log('Dentro de funcao arrow...')
    console.log(this === module.exports)
    console.log(this === exports)
    console.log(this === global)
}
arr()