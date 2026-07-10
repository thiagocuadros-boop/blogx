document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // LÓGICA DE ALTERNAR TEMA (ESCURECER/CLAREAR)
    // ==========================================
    const themeToggleBtn = document.getElementById('themeToggle');

    themeToggleBtn.addEventListener('click', () => {
        if (document.body.classList.contains('dark-theme')) {
            document.body.classList.remove('dark-theme');
            document.body.classList.add('light-theme');
        } else {
            document.body.classList.remove('light-theme');
            document.body.classList.add('dark-theme');
        }
    });

    // ==========================================
    // LÓGICA INTERATIVA DOS CONTADORES DE REAÇÃO
    // ==========================================
    const reactionButtons = document.querySelectorAll('.reaction-btn');

    reactionButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Localiza o elemento de texto interno que contém o número atual
            const countSpan = button.querySelector('.count');
            // Converte o texto atual em número inteiro
            let currentCount = parseInt(countSpan.textContent, 10);
            
            // Incrementa o valor em +1
            currentCount++;
            
            // Atualiza o texto visual do botão com o novo valor
            countSpan.textContent = currentCount;
            
            // Pequeno efeito visual de clique adicionando uma animação temporária
            button.style.transform = 'scale(1.1)';
            setTimeout(() => {
                button.style.transform = 'none';
            }, 100);
        });
    });
});