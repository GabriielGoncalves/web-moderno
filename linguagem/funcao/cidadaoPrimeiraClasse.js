//Função em JS é First-Class Object (Citizens)
//Higher-Order function

//criar de forma literal
function formaLiteral() {}

//Armazenar em uma variavel
const fn = function () {};

//Armazenar em um array
const array = [
  function (a, b) {
    return a * b;
  },
  fn,
  formaLiteral,
];
console.log(array[0](2, 8));

//Armazenar em um atributo de objeto
const obj = {};
obj.falar = function () {
  console.log("OPA");
};
obj.falar();

//Passar funcao como parametro
function run(fn) {
  fn();
}
run(function () {
  console.log("ooooooi");
});

//Uma funcao pode retornar/conter uma funcao
function soma(a, b) {
  return function (c) {
    console.log(a + b + c);
  };
}

soma(3, 4)(5);
const seteMais = soma(3, 4);
seteMais(5);
