const array = [1,2,3,4,5,6,7]

const [n1, n2, n3, n4, , n6 ] = array
console.log(n1, n2, n3, n4, n6)

const [, [, nota]] = [[,8, 9], [8, 9, 10]]
console.log(nota)