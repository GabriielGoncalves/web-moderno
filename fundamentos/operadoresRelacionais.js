console.log('1)', '1' == 1)//compara valores
console.log('2)', '1' === 1)//compara valores e tipos
console.log('3)', '3' != 3) //compara valores
console.log('4)', '3' !== 1)//compara valores e tipos

console.log('5)', 3 > 2)//maior que 
console.log('6)', 3 < 1) //menor que
console.log('7)', 3 <= 1)// menor ou igual a
console.log('8)', 3 >= 1) //maior ou igual a


const d1 = new Date(0)
const d2 = new Date(0)
console.log('9)', d1 == d2)//9 e 10 dão falso pq a comparação é no endereço de memoria
console.log('10)', d1 === d2)
console.log('11', d1.getTime() === d2.getTime());

console.log('12)', undefined == null)
console.log('13)', undefined === null)