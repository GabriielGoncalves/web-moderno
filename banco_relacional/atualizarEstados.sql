update Estados
set nome = 'Maranhão'
where sigla = 'AM'

select est.nome,sigla, populacao from Estados est where sigla = 'AM'


update Estados 
set nome= 'Paraná',
    populacao = 11.32
where sigla = 'PR'

select * from Estados where sigla = 'PR'