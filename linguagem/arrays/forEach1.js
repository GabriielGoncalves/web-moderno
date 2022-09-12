const aprovados = ["Agatha", "Aldo", "Daniel", "Raquel"];

aprovados.forEach(function (nome, indice, array) {
  //1 param = elemento, 2 param= indice, 3 param opcional é o array que ta sendo iterado
  console.log(`${indice + 1}) ${nome}, do array ${array}`);
});

console.log();
aprovados.forEach((nome) => console.log(nome));

const exibirAprovados = (nome) => console.log(nome);
console.log();
aprovados.forEach(exibirAprovados);
