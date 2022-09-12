// Elabore duas funções que recebem três parâmetros: capital inicial, taxa de juros e tempo de aplicação. A
// primeira função retornará o montante da aplicação financeira sob o regime de juros simples e a segunda
// retornará o valor da aplicação sob o regime de juros compostos.

const jurosSimples = (investimento, taxaDeJuros, tempoAplicacao) => {
    const juros = investimento * (taxaDeJuros / 100) * tempoAplicacao
    const valorTotal = juros + investimento
    
    return valorTotal
}
console.log(jurosSimples(50000, 2, 12))


const jurosComposto = (investimento, taxaDeJuros, tempoAplicacao) => {
    const montante = investimento * ((1 + (taxaDeJuros / 100)) ** tempoAplicacao)
    const jurosTotal = montante - investimento

    return montante.toFixed(2)
}
console.log(jurosComposto(1430.26, 9, 48))