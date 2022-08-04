function tratarErroELancar(error){
    // throw new Error("...")
    // throw "deu ruim"
    // throw 10
    throw {
        nome: error.name,
        msg: error.msg,
        date: new Date
    }
}

function nomeGritado(obj){
    try {
        console.log(obj.name.toUpperCase() + '!!!')
    } catch (error) {
        tratarErroELancar(error)
    } finally{
        console.log('final')
    }
}

const pessoa = {nome: "gabriel"}
nomeGritado(pessoa)