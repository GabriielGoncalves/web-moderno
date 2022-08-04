const produtos = [
  { nome: "Notebook", preco: 2499, fragil: true },
  { nome: "Ipad Pro", preco: 4199, fragil: true },
  { nome: "Copo de Vidro", preco: 512.49, fragil: true },
  { nome: "Copo de Plástico", preco: 18.99, fragil: false },
];

const produtosCaros = produtos.filter((p) => {
  return p.preco >= 2499;
});
console.log(produtosCaros);

const caros = (p) => p.preco >= 500;
const fragil = (p) => p.fragil;
console.log();

const carosFrageis = produtos.filter(caros).filter(fragil);
console.log(carosFrageis);
