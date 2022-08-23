select 
        regiao as 'Região',
        sum(populacao) as Total
from Estados
GROUP BY regiao
order by Total desc

select avg(populacao) from Estados