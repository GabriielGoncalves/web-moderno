Array.prototype.reduce2 = (callback, valorInicial) => {
    const indiceAtual = valorInicial ? 0 : 1
    let acumulador = valorInicial || this[0]
    for( let i = indiceAtual; i < this.length; i++){
        acumulador = callback(acumulador, this[i], i, this)
    }
}

const soma = (total, valor) => total + valor
const nums = [1,2,3,4,5,6]
console.log(nums.reduce(soma))