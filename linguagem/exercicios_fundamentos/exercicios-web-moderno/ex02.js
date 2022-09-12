//Escreva uma função que retorne a idade de uma pessoa em anos e retorne a mesma idade em dias.
//Obs: Considere que um ano tem 365 dias. Desconsidere anos bissextos com 366 dias e desconsidere também dias decorridos desde o ultimo aniversário 

const YearsToDays = year => 365 * year
console.log(YearsToDays(25))