//Exemplo de callback no browser

document.getElementsByTagName('body')[0].onclick = (e) => {
    console.log('O evento ocorreu!');
    console.log(e);
}

//Callback ocorre depois do evento, o evento aqui seria o click