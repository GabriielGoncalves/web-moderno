// setTimeout(() => {
//     console.log('Executando callback 1...')

//     setTimeout(() => {
//         console.log('Executando callback 2...')
        

//         setTimeout(() => {
//             console.log('Executando callback 3...')
//         }, 2000)
//     }, 2000)
// }, 2000)

const imprimir = (texto, segundos = 2000) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log(texto)
            resolve()
        }, segundos)
    })
}

imprimir('Olá').then(() => imprimir('Alo')).then(() => imprimir('Ola')).then(() => imprimir('Alo'))