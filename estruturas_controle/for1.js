//No while a gente tem que fazer o mesmo trabalho do for, declarar a variavel, depois colocar a condição e o incremento, mas de formas diferentes. Na linha 3, temos a declaração da variavel para uso no while. Na linha 5 temos que colocar a condicional para o loop nao ser infinito. E por fim, na linha 7 a gente incrementa o valor para em algum momento ele sair do loop.

let contador = 1

while(contador < 10){
    console.log(contador)
    contador++
}

console.log()


//No for podemos fazer todos os passos que fazemos no while, porém tudo em uma unica linha, portanto, o codigo fica menor, mais enxuto
for(let i = 1; i < 10; i++){
    console.log(i)
}

console.log()

const notas = [2,4,6,8,10]
for(let i = 0; i < notas.length; i++){
    console.log('nota =', notas[i])
}