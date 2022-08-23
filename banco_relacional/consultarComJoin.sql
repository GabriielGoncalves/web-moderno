select estado.nome, cidade.nome, regiao from Estados estado, Cidades cidade
where estado.id = cidade.estado_id; --tem um bug que nao traz a cidade, mas no workbench traz


select 
    cidade.nome Cidade,
    estado.nome Estado,
    regiao Regiao
from Estados estado
inner join Cidades cidade -- qual tabela vai ser feita a juncao se a comparacao for true
    on estado.id = cidade.estado_id -- condicao, comparacao