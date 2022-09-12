insert into Estados(id,nome,sigla, regiao, populacao)
values(1000, 'Novo', 'NV', 'Sul', 2.54);

select * from Estados where id = 1000;

insert into Estados(nome,sigla, regiao, populacao)
values('Mais Novo', 'MV', 'Sul', 2.55);
