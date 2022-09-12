insert into Cidades(nome, area, estado_id)
values ('Campinas', 795, 32);

insert into Cidades(nome, area, estado_id)
values ('Niterói', 133.9, 26);

insert into Cidades(nome, area, estado_id)
values ('Caruaru', 920.6, (select id from Estados where sigla = 'PE'));

insert into Cidades(nome, area, estado_id)
values ('Juazeiro do Norte', 248.2, (select id from Estados where sigla = 'CE'));


select * from Estados