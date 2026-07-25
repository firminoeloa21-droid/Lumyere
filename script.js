// Script para interatividade do site Lumyere

// Contador do carrinho
let cartCount = 0;
const cartIcon = document.querySelector('.cart-count');
const addToCartButtons = document.querySelectorAll('.btn-secondary');

addToCartButtons.forEach(button => {
    button.addEventListener('click', function() {
        cartCount++;
        cartIcon.textContent = cartCount;
        
        // Feedback visual
        this.textContent = 'Adicionado! ✓';
        this.style.background = '#4CAF50';
        
        setTimeout(() => {
            this.textContent = 'Adicionar ao Carrinho';
            this.style.background = '';
        }, 2000);
    });
});

// Scroll suave para navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Validação do formulário
const form = document.querySelector('.contato-form');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nome = this.querySelector('input[placeholder="Seu Nome"]').value;
        const email = this.querySelector('input[placeholder="Seu Email"]').value;
        const mensagem = this.querySelector('textarea').value;
        
        if (nome && email && mensagem) {
            alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.\n\nResponderemos em breve no email: ${email}`);
            this.reset();
        }
    });
}

// Animação ao entrar na página
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Log de boas-vindas
console.log('✨ Bem-vindo à Lumyere - Acessórios Exclusivos! ✨');