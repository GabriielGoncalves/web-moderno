const area = (altura, largura) => {
    const area = altura * largura
    if(area > 20){
        console.log('Valor acima do permitido')
    } else {
        console.log(area)
    }
}

console.log(area(2))
console.log(area(2, 2))
console.log(area(2, 8, 9, 10))
console.log(area(5,5))