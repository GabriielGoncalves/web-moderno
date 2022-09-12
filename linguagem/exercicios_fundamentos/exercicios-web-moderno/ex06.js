//Escreva uma função que receba um valor booleano ou numerico. Se o parametro fornecido for booleano, o retorno da função deverá ser o inverso. Por exemplo, se a entrada for false, retornará true. Se o parametro for númerico, o retorno será o inverso, se 1, será -1.
//Se o parametro da entrada não for de nenhum dos tipos acima, retorne "booleano ou numeros esperados porem o parametro é do tipo ..."

const inverteParametro = (parametro) => {
    //const tipo = typeof parametro - forma mais simples de se fazer, armazenar o valor numa variavel e comparar posteriormente
    if(typeof(parametro) == 'boolean'){
        console.log(!parametro)
    } else if(typeof(parametro) == 'number'){
            return parametro * -1
    } else {
        return `booleano ou numeros esperados porem o parametro é do tipo ${typeof(parametro)}`
    }
}

console.log(inverteParametro('string'))