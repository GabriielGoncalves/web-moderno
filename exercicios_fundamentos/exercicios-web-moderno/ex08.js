//Desenvolva uma função que recebe dois numeros inteiros nao negativos (maiores ou iguais a zero) e realize a multiplicação deles. Porém, não utilize o operador de multiplicação.

const multiplica = (numero1, numero2) => {
    if(numero1 != 0 && numero2 != 0) {
        let soma = numero1
        for(let i = 1; i <= numero2 -1; i++){
            soma += numero2
        }
        return soma
    }else {
        return 0
    }
}

console.log(multiplica(5,0))