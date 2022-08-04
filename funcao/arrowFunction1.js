let dobro = function (a){
    return a * 2
}
console.log(dobro(2))

dobro = a => {
    return a * 2
}
console.log(dobro(2))

dobro = a => a * 2 // retorno implicito, sem {} não precisa e nem pode colocar o return
console.log(dobro(2))

let ola = () => 'Olá'
ola = _ => 'Olá' // _ significa que tem um parametro, mas por convenção, entendemos que não há nenhum
console.log(ola('pai'))