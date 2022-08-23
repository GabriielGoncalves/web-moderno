// const fs = require("fs");
const fs = require('fs')

const caminho = __dirname + "/arquivo.jso";

//leitura sincrona => na hora, PERIGOSO, pois trava o event loop
const conteudo = fs.readFileSync(caminho, "utf-8");
console.log(conteudo);
console.log();

//leitura assincrona => recomendado para nao travar o event loop
fs.readFile(caminho, "utf-8", (error, conteudo) => {
  if (error) {
    console.log(error);
  } else {
    const config = JSON.parse(conteudo);//transformar para objeto js
    console.log(config);
  }
});
console.log();

const config = require("./arquivo.json");
console.log(config);
console.log();

fs.readdir(__dirname, (error, arquivos) => {
  if (error) console.log(error);
  else console.log(arquivos);
});

