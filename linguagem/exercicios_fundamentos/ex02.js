// Os triângulos podem ser classificados em 3 tipos quanto ao tamanho de seus lados:
// Equilátero: Os três lados são iguais. Isósceles: Dois lados iguais. Escaleno: Todos os lados são diferentes.
// Crie uma função que recebe os comprimentos dos três lados de um triângulo e retorne sua classificação quanto
// ao tamanho de seus lados. (Neste exemplo deve-se abstrair as condições matemáticas de existência de um
// triângulo).

const identificaTriangulo = (lado1, lado2, altura) => {
    if(typeof lado1 === 'number' && typeof lado2 === 'number' && typeof altura === 'number'){
        if(lado1 === lado2 && lado2 === altura){
            return `Triângulo Equilátero`
        } else if(lado1 === lado2 && lado2 !== altura) {
            return `Triângulo Isósceles`
        } else {
            return `Triângulo Escaleno`
        }
    } else {
        return `ATENÇÃO!!!! Todos os valores devem ser número`
    }
}

console.log(identificaTriangulo(5,5,5))