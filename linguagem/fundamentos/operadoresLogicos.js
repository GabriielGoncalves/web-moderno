function compras(trabalho1, trabalho2){
    const comprarSorvete = trabalho1 || trabalho2
    const comprarTv50Polegadas = trabalho1 && trabalho2
    const comprarTv32Polegadas = trabalho1 != trabalho2
    const ficarSaudavel = !comprarSorvete
    
    return {comprarSorvete, comprarTv50Polegadas, comprarTv32Polegadas, ficarSaudavel}
}

console.log(compras(true, true))
console.log(compras(true, false))
console.log(compras(false, true))
console.log(compras(false, false))