//let e const
{
    var a = 1
    let b = 2
    console.log(b)//acessado apenas aqui, pois let tem escopo de bloco
}
console.log(a)

//Template String
const produto = 'Ipad'
console.log(`${produto} é caro!`)

//Destructuring
const [l, e, ...tras] = 'Cod3r'
console.log(l,e,tras)

const [x, ,y] = [1,2,3]
console.log(x, y)

const {idade, nome} = {nome: 'Gabriel', idade: 23}
console.log(idade, nome)