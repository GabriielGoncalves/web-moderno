//par nome/valor

//contexto lexico = refere-se ao local onde a variavel foi declarada/instanciada, nesse caso existem varios contextos, global, local, de funcao, etc...

const saudacao =  "Opa" //contexto lexico 1 

function teste(){
    const saudacao = "Falaaaa" //contexto lexico 2
    return saudacao
}


//Objetos sao grupos aninhados de chave/valor

const cliente = {
    nome: "Gabriel",
    idade: 23,
    peso: 90,
    endereco:{
        logradouro: "Rua Cândida Maria da Silva",
        numero: 198
    }
}

console.log(saudacao);
console.log(teste())
console.log(cliente)