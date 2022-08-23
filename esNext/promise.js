function falarDepoisDe(segundos, frase) {
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            resolve(frase)
        }, segundos * 1000)
    })
}

falarDepoisDe(3, 'Que Legal!')
    .then(frase => frase.concat('?!?'))
    .then(outraFrase => console.log(outraFrase))

//Se no lugar do resolve (l4) estiver o reject, o retorno nao é pego com o then e sim com o catch.