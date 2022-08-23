//Arrow Function
const soma = (a,b) => a + b
console.log(soma(2,3))

//Arrow Function (this) -> funcoes arrow apontam pra onde foram escritas, portanto this na linha 6 aponta para exports, pois foi escrita dentro do node 
const lexico1 = () => console.log(this === exports) //diferente das function declarations, as arrow function os this nao variam, mesmo que faça o bind
const lexico2 = lexico1.bind({})

lexico1()
lexico2()

//parametro default
function log(texto= 'Node'){
    console.log(texto)
}
log()//se nao for passado nada, o default ta lá pra ser executado
log('Sou mais forte')// se for passado, o valor passado tem precedencia

//Operador Rest
function total(...numeros){
    let total = 0
    numeros.forEach(n =>total += n)
    return total
}
console.log(total(1,2,3,4,5,6))