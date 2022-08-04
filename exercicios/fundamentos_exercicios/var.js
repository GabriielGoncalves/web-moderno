//var tem escopo global e de funcao, portanto se a variavel for definida dentro de uma funcao, ela so vai ser acessada ali
//um bloco qualquer acessará e alterara a variavel, assim como podera ser alterada posteriormente tb

var teste = 1;

{
  var teste = 2;
  console.log(teste);
}

console.log(teste);

function testando() {
  var teste = 100; // escopo de função a variavel é valida apenas no escopo da funcao, portanto o valor de teste que foi alterado na linha 7 para 2, continua sendo 2 ainda
  console.log(teste);
}
testando();

console.log(teste);
