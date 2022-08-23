//Escreve uma função que recebe dois parametros. O primeiro parametro é o elemento que repetirá, enquanto o segundo será o número de vezes que haverá repetição. Um array será retornado

const repete = (elemento, quantidadeRepeticao) => {
    const repeticoes = []
    for(let i = 1; i <= quantidadeRepeticao; i++){
        repeticoes.push(elemento)
    }
    return repeticoes;
}

console.log(repete(3,10))