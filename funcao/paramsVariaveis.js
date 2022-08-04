function soma() {
  let soma = 0;
  for (i in arguments) {
    // toda funcao tem o array arguments que armazena os params da funcao, mesmo se nao existir
    soma += arguments[i];
  }
  return soma;
}

console.log(soma());
console.log(soma(1, 2, 3, 4, 5));
console.log(soma(1));
console.log(soma(1, 'teste'));