select e.nome as 'Empresa', c.nome as 'Cidade' 
from Empresas e, Empresas_Unidades eu, Cidades c
where e.id = eu.empresa_id
and c.id = eu.cidade_id

select * from Empresas_Unidades