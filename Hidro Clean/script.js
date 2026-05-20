const form = document.getElementById('formulario');

form.addEventListener('submit', function(event){

    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const telefone = document.getElementById('telefone').value;
    const servico = document.getElementById('servico').value;
    const mensagem = document.getElementById('mensagem').value;

    const texto =
`Olá, me chamo ${nome}

Telefone: ${telefone}

Serviço: ${servico}

Mensagem:
${mensagem}`;

    const url =
`https://wa.me/5515997085171?text=${encodeURIComponent(texto)}`;

    window.open(url, '_blank');

});