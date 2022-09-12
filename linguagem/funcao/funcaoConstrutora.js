function Carro(velMax = 200, delta = 5){
    //atributo privado, pois quando se criar um novo obj, a partir da palavra new, o this fará referencia ao novo obj, e será undefined
    let velAtual = 5

    //metodos publico
    this.acelerar = function(){
        if(velAtual + delta <= velMax){
            velAtual += delta
        }else {
            velAtual += delta
        }
    }

    this.getVelocidadeAtual = function(){
        return velAtual
    }
}

const uno =  new Carro()
uno.acelerar()
console.log(uno.velAtual)
console.log(uno.getVelocidadeAtual())