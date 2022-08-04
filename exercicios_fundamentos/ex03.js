//Crie uma função que recebe dois parâmetros, base e expoente, e retorne a base elevada ao expoente

const exponenciacao = (base, expoente) => {
  let resultado = 1;
  for (let i = 1; i <= expoente; i++) {
    resultado *= base;
  }
  return resultado;
};

console.log(exponenciacao(5,1));
