function teste(numero){
    if(numero > 7)// se nao tiver bloco, apenas a primeira linha será executada
        console.log(numero)
        
        console.log('final');//sempre será executada, pois está fora da instrução if
}

teste(6)
teste(8)

function teste2(num){
    if(num > 7); {//cuidado com o uso de ; nas estruturas de controle, se estiver antes do bloco, o mesmo será executado, pois não estará ligado a verificação
        console.log(num)
    }
}

teste2(6)
teste2(8)