//Desafio: criar uma funcao factory que retorna objeto dinamicamente

function createProduct(name, price){
    return {
        name, 
        price
    }
}

console.log(createProduct('Laptop', 1895.6))