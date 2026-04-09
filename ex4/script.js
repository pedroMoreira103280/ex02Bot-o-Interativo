const botao = document.getElementById('botao');
const titulo = document.getElementById('titulo');
const mensagem = document.getElementById('mensagem');
const body = document.body;

let modoSith = false;

botao.addEventListener('click', function() {
    modoSith = !modoSith;

    if (modoSith) {
        // Ativar Modo Sith
        body.classList.add('sith-mode');
        titulo.textContent = 'Bem-vindo ao Modo Sith';
        mensagem.textContent = 'O lado sombrio da Força te aguarda, Aprendiz!';
        botao.textContent = '⚔️ Ativar Modo Jedi';
        botao.classList.add('btn-sith');
    } else {
        // Ativar Modo Jedi
        body.classList.remove('sith-mode');
        titulo.textContent = 'Bem-vindo ao Modo Jedi';
        mensagem.textContent = 'A luz está com você, jovem Padawan!';
        botao.textContent = '⚔️ Ativar Modo Sith';
        botao.classList.remove('btn-sith');
    }
});
