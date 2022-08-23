create table if not exists Empresas(
    id int unsigned not null auto_increment,
    nome varchar(255),
    cnpj int unsigned,
    primary key(id),
    unique key(cnpj)
);


-- cidades_empresas

create table if not exists Empresas_Unidades(
    empresa_id int unsigned not null, 
    cidade_id int unsigned not null,
    sede tinyint(1) not null,
    primary key(empresa_id, cidade_id)
);