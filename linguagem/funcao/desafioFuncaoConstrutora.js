class Pessoa{
    constructor(nome){
        this.nome = nome
    }
    
    falar(){
        console.log(`Meu nome é ${this.nome}`)
    }
}

const p1 = new Pessoa('Gabriel')

function Pessoas(nome){
    this.nome = nome

    this.falar = () => {
        console.log(`Meu nome é ${nome}`)
    }
}

const p2 = new Pessoas('Gabriel')