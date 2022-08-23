/*Crie uma função que retorne a string "Olá", concatenada com um argumento text a ser passado
 * como parametro para uma função e com um ponto de exclamação no final "Olá text!"
 */

const HelloMoreTextAndExclamation = text => `Hello, ${text}!`

console.log(HelloMoreTextAndExclamation('Gabriel'))

//Eu estava executando o arquivo e o mesmo não estava exibindo nada no console. 
//Rodei via terminal e nada, portanto lembrei-me que para exibir algo que está sendo retornado da função preciso chamar a mesma no console.log