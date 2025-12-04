// ===========================
// APLICAÇÃO
// ===========================

document.addEventListener('DOMContentLoaded', function() {
    console.log('Aplicação iniciada');
    
    // Inicializar eventos
    initializeEvents();
    
    // Fazer scroll smooth
    enableSmoothScroll();
});

/**
 * Inicializar eventos da aplicação
 */
function initializeEvents() {
    // Event listeners podem ser adicionados aqui
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', handleButtonClick);
    });
}

/**
 * Lidar com cliques em botões
 */
function handleButtonClick(event) {
    const button = event.target;
    console.log('Botão clicado:', button.textContent);
}

/**
 * Habilitar scroll smooth
 */
function enableSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}
