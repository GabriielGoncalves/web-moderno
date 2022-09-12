select * from Estados

select sigla, nome as 'Nome do Estado' from Estados
where regiao = 'Sudeste'

select nome, sigla, populacao from Estados
where populacao >= 10