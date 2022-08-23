//Crie uma função que recebe um número de 1 a 12 e retorne o mês correspondente como uma string.

const Month = (month) => {
    switch(month){
        case 1:
            month = "Janeiro"
        break;
        case 2:
                month = "Fevereiro"
        break;
        case 3:
            month = "Março"
        break;
        case 4:
            month = "Abril"
        break;
        case 5:
            month = "Maio"
        break;
        case 6:
            month = "Junho"
        break;
        case 7:
            month = "Julho"
        break;
        case 8:
            month = "Agosto"
        break;
        case 9:
            month = "Setembro"
        break;
        case 10:
            month = "Outubro"
        break;
        case 11:
            month = "Novembro"
        break;
        case 12:
            month = "Dezembro"
        break;
        default:
            month = "Mês inválido"
        }
        return month
}

console.log(Month(12))