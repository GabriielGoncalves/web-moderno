class Pessoa{
    constructor(nome){
        this.nome = nome
    }
    
    falar(){
        console.log(`Meu nome é ${this.nome}`)
    }
}

const p1 = new Pessoa('Gabriel')

const criarPessoa = function(nome) {
    return {
        falar: () => console.log(`Meu nome é ${nome}`)
    }
}

const p2 = criarPessoa('Gabriel')


//No exemplo com classe o this é variavel, assim como em outras funções, na funcao factory
//o this não variavel, pois ele tem consciencia de qual nome ele tem que chamar
//nao chama do window/global e sim da referencia no momento de criação