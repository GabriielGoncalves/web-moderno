const url = 'http://files.cod3r.com.br/curso-js/funcionarios.json'
const axios = require('axios')


//mulher chinesa com menor salario
axios.get(url).
    then(response => response.data)
    .then(funcionarios => {
        return funcionarios.filter(funcionario => funcionario.genero === 'F' && funcionario.pais === 'China')
    })
    .then(mulherChinesa => mulherChinesa.reduce((func, funcAtual) => {
        if(func.salario < funcAtual.salario) return func
        else return funcAtual
    }))
    .then(funcionarioComMenorSalario => console.log(funcionarioComMenorSalario))