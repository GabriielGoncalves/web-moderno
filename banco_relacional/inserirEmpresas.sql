Alter table Empresas modify cnpj varchar(14)


insert into Empresas(nome, cnpj)
values
    ('Bradesco', 0123456789),
    ('Vale', 0147852369),
    ('Cielo', 0123654987)



--descrever a tabela
desc Empresas


insert into Empresas_Unidades
    (empresa_id, cidade_id,sede)
values
    (1,1,1),
    (1,2,0),
    (2,1,0),
    (2,2,2);