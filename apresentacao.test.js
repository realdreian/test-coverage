const{apresentarUsuario, apresentarUsuarioComIdade, apresentarMensagemDespedida, prepararRecado} = require ('./apresentacao')

/// Cenario 1, testar mensagem de boas vindas com o nome completo

test('deve retornar mensagem de boas vindas com o nome completo', () => {
    const resultado = apresentarUsuario('Andrei' , 'Barbosa')
    expect(resultado).toBe('Olá, Andrei Barbosa! Bem-vindo(a) ao nosso site.')

})

// Cenario 2, testar mensagem de boa vindas com nome completo e idade

test('Deve retornar uma mensagem de boas vindas com nome e idade', () =>{
    const resultado = apresentarUsuarioComIdade('Maria', 'Pereira', 18)

})

//Cenario 3 testar mensagem de despedida com nome completo
test(' Deve retornar uma mensagem de despedida com o nome completo',() =>{
    const resultado = apresentarMensagemDespedida('Jose', 'Ausente')
    expect(resultado).toBe('Adeus Jose Ausente! Espero não te ver mais')
})

// cenario 4 preparar recado

test('Deve retornar uma mensagem ao usuario chamando pelo nome, informando um recado',() =>{
    const resultado = prepararRecado('VAGABUNDO', 'MIL GRAU')
    expect(resultado).toBe('Olá, VAGABUNDO MIL GRAU! Temos um recado importante para você.')
})

