select * from Prefeitos
select * from Cidades
select * from Cidades c inner join Prefeitos p on c.id = p.cidade_id -- para funcionar tem que colocar apelido nas colunas com o as, pq esse plugin nao lida bem com nomes repetidos

select c.id as 'Cidade Id', c.nome as 'Cidade', p.nome as 'Prefeito', p.cidade_id as 'cidade id' from Cidades c left join Prefeitos p on c.id = p.cidade_id --left join traz a tabela referenciada no from, lado "esquerdo"


select c.id as 'Cidade Id', c.nome as 'Cidade', p.nome as 'Prefeito', p.cidade_id as 'cidade id' from Cidades c right join Prefeitos p on c.id = p.cidade_id --right join traz as linhas que tem relação, e a tabela do right join "direito"


--Mysql nao implementa full join, porém podemos simular a execução com union

select c.id as 'Cidade Id', c.nome as 'Cidade', p.nome as 'Prefeito', p.cidade_id as 'cidade id' from Cidades c left join Prefeitos p on c.id = p.cidade_id
union
select c.id as 'Cidade Id', c.nome as 'Cidade', p.nome as 'Prefeito', p.cidade_id as 'cidade id' from Cidades c right join Prefeitos p on c.id = p.cidade_id