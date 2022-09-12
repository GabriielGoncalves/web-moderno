function Humano(){
    this.idade = 0

    setInterval(function(){
        this.idade++
        console.log(this.idade);
    }/*.bind(this)*/, 1000)
}//para resolver aqui tem que usar a funcao bind, pois quem chamará a funcao está em outro contexto lexico

function Pessoa(){
    this.idade = 0

    const self = this //self sempre aponta para a mesma referencia que é pessoa
    setInterval(function(){
        self.idade++
        console.log(self.idade);
    }, 1000)
}

new Pessoa
new Humano