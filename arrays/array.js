let aprovados = new Array('Bia', 'Carlos', 'Ana')
console.log(aprovados)

aprovados = ['Bia', 'Carlos', 'Ana'] //forma literal de criar um array
console.log(aprovados[0]) //forma de acessar um elemento especifico
console.log(aprovados[3]); //se acessar valor que nao tem no array, retorna undefined

aprovados[3] = 'Gabriel' //adiciona dinamicamente elementos no array
aprovados.push('Abia') //segunda forma de adicionar elemento no array, via metodo de array
console.log(aprovados.length);//retorna a quantidade de elementos dentro do array

aprovados[9] = 'Rafael' //se adicionar um elemento é uma posicao distante da ultima posicao até então, ele vai ser adicionado, e as posicoes que estão entre a nova ultima posicao e a antiga ultima posicao, serão undefined, mas existirão

console.log(aprovados.length);
console.log(aprovados[8] === undefined);
console.log(aprovados);//aqui prova o comentario da linha 12

aprovados.sort()
console.log(aprovados)

aprovados = ['Bia', 'Carlos', 'Ana']
aprovados.splice(1, 0, 'Eleento1', 'Elemento2')//primeiro parametro onde será executada a ação, segundo parametro a quantidade de itens que será excluido e o terceiro, os itens que serão inseridos
console.log(aprovados);
