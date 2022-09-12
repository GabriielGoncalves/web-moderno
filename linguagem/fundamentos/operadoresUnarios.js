let numero1 = 1
let numero2 = 2

numero1++ //forma pos fixada
console.log(numero1)

--numero1 //forma pre fixada. GERALMENTE usada quando tem que fazer uma operação antes de uma verificação
console.log(numero1)

console.log(++numero1 === numero2--)
//foi realizado primeiro o incremento, posteriormente a comparação, e depois da comparação 
//o decremento, portanto, no momento da comparação os valores eram iguais