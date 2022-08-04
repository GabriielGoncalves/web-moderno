let m = { e: {} } //m = module, e = exports
const t = m.e //t = this
const e = m.e  //e = exports

m = {e: {teste: 'Bem vindo ao JS'}}
console.log(t, e)// {}, {}
console.log(m.e)//Bem vindo ao JS