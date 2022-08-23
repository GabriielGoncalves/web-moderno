const numeros = [4,3,2,1]

numeros.sort() //organiza os numeros em ordem crescente. Strings em ordem alfabetica
console.log(numeros)

numeros.push(5)//adiciona elemento no final do array
console.log(numeros)

numeros.pop() //remove o ultimo elemento do array
console.log(numeros);

numeros.shift() //remove o primeiro elemento do array
console.log(numeros);

numeros.unshift(1)//adiciona elemento na primeira posicao do array
console.log(numeros);

let newNumeros = numeros.slice(0, 1)//retorna um novo array com base nos parametros. O primeiro parametro estará dentro do array, para o segundo parametro, sempre estará o numero - 1, ou seja, se o segundo parametro for 50, o ultimo elemento no array será o 49
console.log(newNumeros);

newNumeros.splice(1, 0, 1, 2, 3, 4)
console.log(newNumeros);