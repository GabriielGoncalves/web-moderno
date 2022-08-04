const pessoa = {
    saudacao: 'Bom dia',
    falar(){
        console.log(this.saudacao)
    }
}

pessoa.falar()

const falar = pessoa.falar
falar() //como o this varia, ele nao consegue resolver, pois no objeto global, nao existe a funcao falar

const fala = pessoa.falar.bind(pessoa)
fala()