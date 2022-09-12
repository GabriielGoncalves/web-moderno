const valores = [0,1,2,3,4,5,6,7,8,9,10]
console.log(valores[1])// acessado por indice 
console.log(valores[11]) //acessando uma posição ainda inexistente, retorna undefined, pois nao foi nem definida

valores[11] = 11 //adicionando dinamicamente um valor no array
console.log('\n',valores.length)
console.log(valores)

valores.push({id: 1}, false, null, "teste")//como a estrutura é heterogenea pode adicionar n tipos, porem nao é aconselhado
console.log('\n',valores)

console.log(valores.pop())//exclui o ultimo elemento e retorna o elemento excluido
console.log(valores)

delete valores[0]//exclui o elemento especifico
console.log('\n', valores)