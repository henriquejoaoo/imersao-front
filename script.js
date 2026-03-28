
// Seleciona todos os botões de perfil para ativar interatividade.
const profileButtons = document.querySelectorAll('.profile button');
profileButtons.forEach((button) => {
    // Adiciona evento de clique em cada botão de perfil.
    button.addEventListener('click', () => {
        const profileImage = button.querySelector('img');
        const profileName = button.querySelector('span');

        if (profileName) {
            localStorage.setItem('perfilAtivoNome', profileName.textContent.trim());
        }

        if (profileImage) {
            localStorage.setItem('perfilAtivoImagem', profileImage.src);
        }

        // Remove classe .active de todos os perfis.
        profileButtons.forEach((b) => b.classList.remove('active'));
        // Adiciona classe .active ao perfil clicado.
        button.classList.add('active');
    });
});

// Inicialmente esconde o corpo para efeito de fade-in.
document.body.style.opacity = 0;
// Aplica uma transição e mostra o corpo após pequeno delay.
setTimeout(() => {
    document.body.style.transition = 'opacity 0.8s ease-in-out';
    document.body.style.opacity = 1;
}, 50);