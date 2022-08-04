Array.prototype.forEach2 = function(callback){
    for(let i = 0; i < this.length; i++){
        callback(this[i], i, this)
    }
}

//Logica do forEach nas linhas 1 a 5

const aprovados = ["Agatha", "Aldo", "Daniel", "Raquel"];

aprovados.forEach2(function (nome, indice, array) {
  //1 param = elemento, 2 param= indice, 3 param opcional é o array que ta sendo iterado
  console.log(`${indice + 1}) ${nome}, do array ${array}`);
});