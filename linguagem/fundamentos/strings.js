const escola = "cod3r"

console.log(escola.charAt(4))//retorna o caractere da posição informada
console.log(escola.charAt(5))//não retorna erro se a posicao nao existir
console.log(escola.charCodeAt(3))//retorna o valor do elemento na tabela unicode
console.log(escola.indexOf("3"))//retorna o indice do 1 elemento

console.log(escola.substring(1))//retorna a partir do elemento indicado
console.log(escola.substring(1,4))//retorna a partir do elemento indicado, excluindo o ultimo elemento

console.log("Escola ".concat(escola).concat("!"))//concatena as strings
console.log(escola.replace(3, "e"))//troca os valores 3 por valores 'e'

console.log("Ana, Maria, Pedro, João".split(','))//retorna um array com os elementos



//TEMPLATES STRING

const nome = "Gabriel"
const concatenacao = "Olá" + nome + "!"
const template = `Olá 
    ${nome}!
`

console.log(concatenacao, template)// mesma saida, porem o template é mais flexivel, quanto a espaços e etc

//expressoes dentro do template
console.log(`1 + 1 = ${1+1}`)

const up = texto => texto.toUpperCase()
console.log(`Ei... ${up("cuidado")}`)