// ==========================================================================
//   INICIALIZAÇÃO DA PÁGINA INICIAL
// ==========================================================================

document.addEventListener('DOMContentLoaded', function() {
    initializeFloatingCards();
    initializeButtons();
    initializeModal();
    addBrainHoverEffect();
    optimizeForMobile();
});

// ==========================================================================
//   CARTAS FLUTUANTES NO FUNDO
// ==========================================================================

function initializeFloatingCards() {
    const floatingCardsContainer = document.querySelector('.floating-cards');
    
    // Ajustar intervalo baseado no tamanho da tela
    const cardInterval = adjustFloatingCardsForScreen();
    
    // Criar cartas flutuantes periodicamente
    setInterval(() => {
        createFloatingCard();
    }, cardInterval);
    
    // Criar algumas cartas iniciais (mais em telas pequenas para compensar o espaço)
    const initialCards = window.innerWidth < 480 ? 4 : window.innerWidth < 768 ? 5 : 6;
    for (let i = 0; i < initialCards; i++) {
        setTimeout(() => {
            createFloatingCard();
        }, i * 500); // Intervalo menor entre cartas iniciais
    }
}

function createFloatingCard() {
    const floatingCardsContainer = document.querySelector('.floating-cards');
    const card = document.createElement('div');
    card.className = 'floating-card';
    
    // Diferentes tipos de animação
    const animationTypes = ['flipping', 'rotating', 'pulsing'];
    const randomAnimation = animationTypes[Math.floor(Math.random() * animationTypes.length)];
    
    if (Math.random() < 0.7) { // 70% das cartas terão animação especial
        card.classList.add(randomAnimation);
    }
    
    // Diferentes símbolos para as cartas
    const symbols = ['?', '♠', '♥', '♦', '♣', '★', '♪', '♫'];
    card.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    
    // Posição aleatória na tela (espalhadas)
    const leftPosition = Math.random() * (window.innerWidth - 60);
    const topPosition = Math.random() * (window.innerHeight - 60);
    card.style.left = leftPosition + 'px';
    card.style.top = topPosition + 'px';
    
    // Duração da animação mais variada
    const duration = 6 + Math.random() * 6; // Entre 6 e 12 segundos
    card.style.animationDuration = duration + 's';
    
    // Adicionar ao container
    floatingCardsContainer.appendChild(card);
    
    // Remover a carta após um tempo com animação de fade-out
    setTimeout(() => {
        if (card.parentNode) {
            // Aplicar animação de fade-out
            card.style.animation = 'fadeOut 1s ease-out forwards';
            
            // Remover a carta após a animação de fade-out
            setTimeout(() => {
                if (card.parentNode) {
                    card.parentNode.removeChild(card);
                }
            }, 1000); // Tempo da animação fadeOut
        }
    }, duration * 1000); // Sem margem extra, fade-out controlado
}

// ==========================================================================
//   BOTÕES E NAVEGAÇÃO
// ==========================================================================

function initializeButtons() {
    const playButton = document.getElementById('playBtn');
    const howToPlayButton = document.getElementById('howToPlayBtn');
    
    // Verificar se os elementos existem antes de adicionar event listeners
    if (!playButton || !howToPlayButton) {
        console.error('Botões não encontrados:', { playButton, howToPlayButton });
        return;
    }
    
    // Botão Jogar - navegar para o jogo
    playButton.addEventListener('click', function() {
        // Adicionar efeito de clique
        this.style.transform = 'translateY(-2px)';
        
        setTimeout(() => {
            // Navegar para a página do jogo
            window.location.href = 'game.html';
        }, 200);
    });
    
    // Botão Como Jogar - abrir modal
    howToPlayButton.addEventListener('click', function() {
        openHelpModal();
    });
    
    // Efeitos sonoros simulados (vibração visual)
    playButton.addEventListener('mousedown', function() {
        this.style.transform = 'translateY(-2px) scale(0.98)';
    });
    
    playButton.addEventListener('mouseup', function() {
        this.style.transform = 'translateY(-5px) scale(1)';
    });
    
    howToPlayButton.addEventListener('mousedown', function() {
        this.style.transform = 'translateY(0) scale(0.98)';
    });
    
    howToPlayButton.addEventListener('mouseup', function() {
        this.style.transform = 'translateY(-2px) scale(1)';
    });
}

// ==========================================================================
//   MODAL DE AJUDA
// ==========================================================================

function initializeModal() {
    const modal = document.getElementById('howToPlayModal');
    const closeBtn = document.querySelector('.close-btn');
    
    // Verificar se os elementos existem
    if (!modal || !closeBtn) {
        console.error('Elementos do modal não encontrados:', { modal, closeBtn });
        return;
    }
    
    // Fechar modal ao clicar no X
    closeBtn.addEventListener('click', function() {
        closeHelpModal();
    });
    
    // Fechar modal ao clicar fora dele
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeHelpModal();
        }
    });
    
    // Fechar modal com a tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeHelpModal();
        }
    });
}

function openHelpModal() {
    const modal = document.getElementById('howToPlayModal');
    if (!modal) {
        console.error('Modal não encontrado');
        return;
    }
    modal.classList.remove('hidden');
    modal.style.display = 'flex';
    
    // Prevenir scroll do body
    document.body.style.overflow = 'hidden';
    
    // Focar no modal para acessibilidade
    modal.focus();
}

function closeHelpModal() {
    const modal = document.getElementById('howToPlayModal');
    if (!modal) {
        console.error('Modal não encontrado');
        return;
    }
    
    // Adicionar animação de saída
    modal.style.animation = 'modalSlideOut 0.3s ease-in-out';
    
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.style.display = 'none';
        modal.style.animation = '';
        
        // Restaurar scroll do body
        document.body.style.overflow = 'auto';
    }, 300);
}

// ==========================================================================
//   ANIMAÇÕES ADICIONAIS
// ==========================================================================

// Adicionar animação de entrada suave para os elementos
function addEntranceAnimations() {
    const elements = document.querySelectorAll('.game-title, .brain-icon, .buttons-container');
    
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// Executar animações de entrada após o carregamento
window.addEventListener('load', function() {
    setTimeout(addEntranceAnimations, 100);
});

// ==========================================================================
//   EFEITOS VISUAIS ADICIONAIS
// ==========================================================================

// Efeito de partículas ao passar o mouse sobre o cérebro
function addBrainHoverEffect() {
    const brainIcon = document.querySelector('.brain-icon');
    
    if (!brainIcon) {
        console.error('Ícone do cérebro não encontrado');
        return;
    }
    
    brainIcon.addEventListener('mouseenter', function() {
        this.style.filter = 'drop-shadow(0 10px 30px rgba(99, 102, 241, 0.4)) brightness(1.1)';
        this.style.transform = 'scale(1.05)';
    });
    
    brainIcon.addEventListener('mouseleave', function() {
        this.style.filter = 'drop-shadow(0 10px 20px rgba(0, 0, 0, 0.2))';
        this.style.transform = 'scale(1)';
    });
}

// Inicializar efeitos adicionais


// ==========================================================================
//   RESPONSIVIDADE E OTIMIZAÇÕES
// ==========================================================================

// Ajustar número de cartas flutuantes baseado no tamanho da tela
function adjustFloatingCardsForScreen() {
    const screenWidth = window.innerWidth;
    let cardInterval;
    
    if (screenWidth < 480) {
        cardInterval = 1500; // Mais cartas em telas pequenas
    } else if (screenWidth < 768) {
        cardInterval = 1800;
    } else {
        cardInterval = 2000;
    }
    
    return cardInterval;
}

// Otimizar performance em dispositivos móveis
function optimizeForMobile() {
    const floatingCardsContainer = document.querySelector('.floating-cards');
    if (floatingCardsContainer) {
        // Sempre mostrar as cartas, mas com menos frequência em telas pequenas
        floatingCardsContainer.style.display = 'block';
    }
}

// Executar otimizações
window.addEventListener('resize', optimizeForMobile);


// ==========================================================================
//   ANIMAÇÃO CSS ADICIONAL PARA MODAL
// ==========================================================================

// Adicionar keyframe para animação de saída do modal
const style = document.createElement('style');
style.textContent = `
    @keyframes modalSlideOut {
        0% {
            transform: scale(1) translateY(0);
            opacity: 1;
        }
        100% {
            transform: scale(0.7) translateY(-50px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);