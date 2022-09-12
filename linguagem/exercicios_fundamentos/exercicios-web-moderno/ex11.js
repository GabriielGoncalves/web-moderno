//Crie uma função que receba um array e retorne o primeiro e o ultimo elemento desse array em um novo array

const novoArray = (array) => {
    let newArray = []
    newArray.push(array.shift())
    newArray.push(array.pop())
    return newArray
}

console.log(novoArray([1,2,3,4,5,6,7,8,9,10]))