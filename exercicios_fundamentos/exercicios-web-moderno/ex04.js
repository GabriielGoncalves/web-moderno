//Desenvolva uma função que receba dois parametros, um é a quantidade de horas trabalhadas por um funcionário num mês e o outro é o valor ganho por hora. O retorno da função deve ser a string "Salario igual a R$ X", onde X é o valor do salario
//Se o funcionario trabalhou mais de 200h no mes, tem um bonus de 3%

const calculaSalario = (horasTrabalhadas, valorHoras) => {
  if (horasTrabalhadas > 200) {
    return `Salário liquido é igual a ${horasTrabalhadas * valorHoras * 1.03}`;
  } else {
    return `Salário liquido é igual a ${horasTrabalhadas * valorHoras}`;
  }
};

console.log(calculaSalario(201, 55));
