function criarNome(nome, sobrenome, idade) {
    if(!!idade){
        return `${nome}, ${sobrenome} anos`
    }
    return `${nome} ${sobrenome}`;
}

function mensagemBoasVindas(nomeCompleto){
    return`Olá, ${nomeCompleto}! Bem-vindo(a) ao nosso site.`}

function mensagemDespedida(nomeCompleto){
    return `Adeus ${nomeCompleto}! Espero não te ver mais`;
}

function mensagemRecado(nomeCompleto) {
  return `Olá, ${nomeCompleto}! Temos um recado importante para você.`;
}



module.exports = {
    criarNome,
    mensagemBoasVindas,
    mensagemDespedida,
    mensagemRecado
}


