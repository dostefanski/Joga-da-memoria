// Classe responsável pelo gerenciamento do timer
class GameTimer {
    constructor() {
        this.startTime = null;
        this.elapsedTime = 0;
        this.timerInterval = null;
        this.isPaused = false;
    }

    start() {
        if (!this.startTime) {
            this.startTime = Date.now() - this.elapsedTime;
        }
        this.timerInterval = setInterval(() => this.updateDisplay(), 1000);
        this.isPaused = false;
    }

    pause() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
        this.isPaused = true;
    }

    reset() {
        this.pause();
        this.startTime = null;
        this.elapsedTime = 0;
        this.updateDisplay();
    }

    updateDisplay() {
        if (this.startTime && !this.isPaused) {
            this.elapsedTime = Date.now() - this.startTime;
        }
        const seconds = Math.floor(this.elapsedTime / 1000);
        const minutes = Math.floor(seconds / 60);
        const displaySeconds = seconds % 60;
        document.getElementById('timer').textContent = 
            `${minutes.toString().padStart(2, '0')}:${displaySeconds.toString().padStart(2, '0')}`;
    }

    getElapsedSeconds() {
        return Math.floor(this.elapsedTime / 1000);
    }

    getFormattedTime() {
        const seconds = Math.floor(this.elapsedTime / 1000);
        const minutes = Math.floor(seconds / 60);
        const displaySeconds = seconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${displaySeconds.toString().padStart(2, '0')}`;
    }
}

// Classe responsável pelo sistema de pontuação
class ScoreManager {
    constructor() {
        this.score = 0;
        this.moves = 0;
        this.level = 1;
    }

    addPoints(basePoints, timeBonus = 0) {
        const points = basePoints + timeBonus;
        this.score += points;
        this.updateDisplay();
        return points;
    }

    incrementMoves() {
        this.moves++;
        this.updateDisplay();
    }

    nextLevel() {
        this.level++;
        this.updateDisplay();
    }

    reset() {
        this.score = 0;
        this.moves = 0;
        this.level = 1;
        this.updateDisplay();
    }

    updateDisplay() {
        document.getElementById('score').textContent = this.score;
        document.getElementById('moves').textContent = this.moves;
        document.getElementById('currentLevel').textContent = this.level;
    }

    getStats() {
        return {
            score: this.score,
            moves: this.moves,
            level: this.level
        };
    }
}

// Classe responsável pela lógica das cartas
class Card {
    constructor(emoji, id) {
        this.emoji = emoji;
        this.id = id;
        this.isFlipped = false;
        this.isMatched = false;
        this.element = null;
    }

    createElement() {
        console.log(`🃏 Criando elemento para carta ${this.id} com emoji:`, this.emoji);
        
        this.element = document.createElement('div');
        if (!this.element) {
            console.error(`❌ Falha ao criar elemento div para carta ${this.id}`);
            return null;
        }
        
        this.element.className = 'memory-card';
        this.element.dataset.cardId = this.id;
        
        this.element.innerHTML = `
            <div class="card-front">?</div>
            <div class="card-back">${this.emoji}</div>
        `;
        
        console.log(`✅ Elemento criado para carta ${this.id}:`, this.element);
        return this.element;
    }

    flip() {
        if (this.isFlipped || this.isMatched) {
            console.log(`⚠️ Carta ${this.id} não pode ser virada: isFlipped=${this.isFlipped}, isMatched=${this.isMatched}`);
            return false;
        }
        
        this.isFlipped = true;
        if (this.element) {
            this.element.classList.add('flipped');
            console.log(`🔄 Carta ${this.id} virada: ${this.emoji}`);
        } else {
            console.error(`❌ Elemento não encontrado para carta ${this.id}`);
        }
        return true;
    }

    unflip() {
        if (!this.isFlipped || this.isMatched) {
            console.log(`⚠️ Carta ${this.id} não pode ser desvirada: isFlipped=${this.isFlipped}, isMatched=${this.isMatched}`);
            return;
        }
        
        this.isFlipped = false;
        if (this.element) {
            this.element.classList.remove('flipped');
            console.log(`🔙 Carta ${this.id} desvirada`);
        } else {
            console.error(`❌ Elemento não encontrado para carta ${this.id}`);
        }
    }

    setMatched() {
        this.isMatched = true;
        if (this.element) {
            this.element.classList.add('matched');
            console.log(`✅ Carta ${this.id} marcada como combinada: ${this.emoji}`);
        } else {
            console.error(`❌ Elemento não encontrado para carta ${this.id}`);
        }
    }
}

// Classe responsável pelo tabuleiro do jogo
class GameBoard {
    constructor() {
        console.log('🎮 Inicializando GameBoard...');
        this.cards = [];
        this.flippedCards = [];
        this.boardElement = document.getElementById('gameBoard');
        
        if (!this.boardElement) {
            console.error('❌ Elemento gameBoard não encontrado no DOM!');
            return;
        }
        
        console.log('✅ Elemento gameBoard encontrado:', this.boardElement);
        this.emojis = ['🎮', '🎯', '🎲', '🎪', '🎨', '🎭', '🎬', '🎵', '🎸', '🎺', '🎻', '🎤'];
    }

    createBoard(pairs) {
        console.log(`🎯 Criando tabuleiro com ${pairs} pares...`);
        
        if (!this.boardElement) {
            console.error('❌ Não é possível criar tabuleiro: elemento gameBoard não existe!');
            return;
        }
        
        this.cards = [];
        this.flippedCards = [];
        this.boardElement.innerHTML = '';
        
        // Selecionar emojis aleatórios
        const selectedEmojis = this.getRandomEmojis(pairs);
        console.log('🎲 Emojis selecionados:', selectedEmojis);
        
        const cardEmojis = [...selectedEmojis, ...selectedEmojis];
        
        // Embaralhar as cartas
        this.shuffleArray(cardEmojis);
        console.log('🔀 Cartas embaralhadas:', cardEmojis);
        
        // Criar cartas
        cardEmojis.forEach((emoji, index) => {
            const card = new Card(emoji, index);
            this.cards.push(card);
            const cardElement = card.createElement();
            
            if (cardElement) {
                this.boardElement.appendChild(cardElement);
                console.log(`✅ Carta ${index} criada:`, emoji);
            } else {
                console.error(`❌ Falha ao criar carta ${index}:`, emoji);
            }
        });
        
        console.log(`🎪 Total de cartas criadas: ${this.cards.length}`);
        this.updateBoardLayout(pairs);
    }

    getRandomEmojis(count) {
        const shuffled = [...this.emojis].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, count);
    }

    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    updateBoardLayout(pairs) {
        // Remove todas as classes de grid existentes
        this.boardElement.className = 'game-board';
        
        // Adiciona a classe de grid apropriada baseada no número de pares
        if (pairs === 2) {
            this.boardElement.classList.add('grid-2x2');
        } else if (pairs === 3) {
            this.boardElement.classList.add('grid-3x2');
        } else if (pairs === 6) {
            this.boardElement.classList.add('grid-4x3');
        } else if (pairs === 8) {
            this.boardElement.classList.add('grid-4x4');
        } else if (pairs === 10) {
            this.boardElement.classList.add('grid-5x4');
        } else if (pairs === 12) {
            this.boardElement.classList.add('grid-6x5');
        }
    }

    handleCardClick(cardId, onCardFlip) {
        // Limpar cartas órfãs antes de processar novo clique
        this.cleanOrphanedCards();
        
        const card = this.cards[cardId];
        
        console.log(`🖱️ Clique na carta ${cardId}:`, card ? `${card.emoji} (flipped: ${card.isFlipped}, matched: ${card.isMatched})` : 'CARTA NÃO ENCONTRADA');
        
        if (!card) {
            console.error(`❌ Carta ${cardId} não encontrada no array de cartas`);
            return false;
        }
        
        // Impedir cliques se já há 2 cartas viradas (aguardando verificação)
        if (this.flippedCards.length >= 2) {
            console.log(`⚠️ Aguardando verificação de match, clique ignorado`);
            return false;
        }
        
        if (!card.flip()) {
            console.log(`⚠️ Carta ${cardId} não pôde ser virada`);
            return false;
        }
        
        this.flippedCards.push(card);
        console.log(`📋 Cartas viradas: ${this.flippedCards.length}/2`);
        
        if (this.flippedCards.length === 2) {
            console.log(`⏱️ Aguardando 600ms para verificar match...`);
            setTimeout(() => {
                const isMatch = this.checkMatch();
                onCardFlip(isMatch);
            }, 600);
        }
        
        return true;
    }

    checkMatch() {
        const [card1, card2] = this.flippedCards;
        
        if (!card1 || !card2) {
            console.error(`❌ Erro: cartas inválidas para verificação`, { card1, card2 });
            this.flippedCards = [];
            return false;
        }
        
        console.log(`🔍 Verificando match: Carta ${card1.id} (${card1.emoji}) vs Carta ${card2.id} (${card2.emoji})`);
        
        if (card1.emoji === card2.emoji) {
            console.log(`✅ MATCH encontrado! ${card1.emoji}`);
            card1.setMatched();
            card2.setMatched();
            this.flippedCards = [];
            return true;
        } else {
            console.log(`❌ Não é match: ${card1.emoji} !== ${card2.emoji}`);
            setTimeout(() => {
                console.log(`🔄 Desvirando cartas após 500ms`);
                if (card1 && !card1.isMatched) {
                    card1.unflip();
                    console.log(`🔙 Carta ${card1.id} desvirada`);
                }
                if (card2 && !card2.isMatched) {
                    card2.unflip();
                    console.log(`🔙 Carta ${card2.id} desvirada`);
                }
                this.flippedCards = [];
                console.log(`🧹 Array flippedCards limpo`);
            }, 500);
            return false;
        }
    }

    isComplete() {
        const matchedCards = this.cards.filter(card => card.isMatched);
        const totalCards = this.cards.length;
        const isComplete = this.cards.every(card => card.isMatched);
        
        console.log(`🏁 Verificando conclusão: ${matchedCards.length}/${totalCards} cartas combinadas`);
        console.log(`📊 Status das cartas:`, this.cards.map(card => `${card.id}:${card.isMatched ? '✅' : '❌'}`).join(' '));
        
        if (isComplete) {
            console.log('🎉 JOGO COMPLETO!');
        }
        
        return isComplete;
    }

    // Função para limpar cartas órfãs que ficaram viradas
    cleanOrphanedCards() {
        const orphanedCards = this.cards.filter(card => 
            card.isFlipped && !card.isMatched && !this.flippedCards.includes(card)
        );
        
        if (orphanedCards.length > 0) {
            console.log(`🧹 Limpando ${orphanedCards.length} cartas órfãs:`, orphanedCards.map(c => c.id));
            orphanedCards.forEach(card => {
                card.unflip();
                console.log(`🔄 Carta órfã ${card.id} foi desvirada`);
            });
        }
    }

    showHint() {
        const unmatchedCards = this.cards.filter(card => !card.isMatched && !card.isFlipped);
        if (unmatchedCards.length < 2) return;
        
        // Encontrar um par
        for (let i = 0; i < unmatchedCards.length; i++) {
            for (let j = i + 1; j < unmatchedCards.length; j++) {
                if (unmatchedCards[i].emoji === unmatchedCards[j].emoji) {
                    this.highlightCards([unmatchedCards[i], unmatchedCards[j]]);
                    return;
                }
            }
        }
    }

    highlightCards(cards) {
        cards.forEach(card => {
            card.element.classList.add('hint');
            setTimeout(() => {
                card.element.classList.remove('hint');
            }, 2000);
        });
    }
}

// Classe principal do jogo
class MemoryGame {
    constructor() {
        console.log('🎮 Inicializando MemoryGame...');
        
        // Armazenar referência global para verificação
        window.memoryGameInstance = this;
        
        this.timer = new GameTimer();
        this.scoreManager = new ScoreManager();
        this.gameBoard = new GameBoard();
        this.isGameActive = false;
        this.isPaused = false;
        this.difficulty = 'easy';
        this.difficultySettings = {
            easy: { pairs: 6, timeBonus: 10 },
            medium: { pairs: 8, timeBonus: 15 },
            hard: { pairs: 12, timeBonus: 20 }
        };
        
        // Verificar se elementos essenciais existem
        this.checkEssentialElements();
        
        this.initializeEventListeners();
        this.updateUI();
        
        console.log('✅ MemoryGame inicializado com sucesso!');
    }
    
    checkEssentialElements() {
        const essentialElements = [
            'gameBoard', 'startBtn', 'pauseBtn', 'hintBtn',
            'timer', 'moves', 'score', 'currentLevel'
        ];
        
        console.log('🔍 Verificando elementos essenciais...');
        
        essentialElements.forEach(elementId => {
            const element = document.getElementById(elementId);
            if (element) {
                console.log(`✅ Elemento ${elementId} encontrado`);
            } else {
                console.error(`❌ Elemento ${elementId} NÃO encontrado!`);
            }
        });
    }

    initializeEventListeners() {
        // Botões de controle
        document.getElementById('startBtn').addEventListener('click', () => {
            if (this.isGameActive) {
                this.restartGame();
            } else {
                this.startGame();
            }
        });
        document.getElementById('pauseBtn').addEventListener('click', () => this.togglePause());
        document.getElementById('hintBtn').addEventListener('click', () => this.showHint());
        
        // Seletor de dificuldade (usando botões ao invés de select)
        document.querySelectorAll('.difficulty-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Remove active de todos os botões
                document.querySelectorAll('.difficulty-btn').forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-pressed', 'false');
                });
                // Adiciona active ao botão clicado
                e.target.classList.add('active');
                e.target.setAttribute('aria-pressed', 'true');
                this.difficulty = e.target.dataset.difficulty;
                
                // Reiniciar o jogo imediatamente com a nova dificuldade
                this.restartGame();
            });
        });
        
        // Cliques nas cartas
        document.getElementById('gameBoard').addEventListener('click', (e) => {
            console.log('🖱️ Clique detectado no gameBoard:', e.target);
            const card = e.target.closest('.memory-card');
            console.log('🎯 Carta encontrada:', card ? `ID: ${card.dataset.cardId}` : 'NENHUMA');
            console.log('🎮 Estado do jogo:', { isGameActive: this.isGameActive, isPaused: this.isPaused });
            
            if (card && this.isGameActive && !this.isPaused) {
                const cardId = parseInt(card.dataset.cardId);
                console.log(`✅ Processando clique na carta ${cardId}`);
                this.handleCardClick(cardId);
            } else {
                if (!card) console.log('⚠️ Clique não foi em uma carta');
                if (!this.isGameActive) console.log('⚠️ Jogo não está ativo');
                if (this.isPaused) console.log('⚠️ Jogo está pausado');
            }
        });
        
        // Modais
        document.querySelectorAll('.close-btn').forEach(closeBtn => {
            closeBtn.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal-overlay');
                if (modal) {
                    modal.style.display = 'none';
                }
            });
        });
        
        // Botões de continuar
        const nextLevelBtn = document.getElementById('nextLevelBtn');
        const playAgainBtn = document.getElementById('playAgainBtn');
        const victoryCloseBtn = document.getElementById('victoryCloseBtn');
        
        if (nextLevelBtn) {
            nextLevelBtn.addEventListener('click', () => this.nextLevel());
        }
        
        if (playAgainBtn) {
            playAgainBtn.addEventListener('click', () => this.restartGame());
        }
        
        // Botão X para fechar janela de vitória
        if (victoryCloseBtn) {
            victoryCloseBtn.addEventListener('click', () => {
                const victoryScreen = document.getElementById('victoryScreen');
                if (victoryScreen) {
                    victoryScreen.style.display = 'none';
                }
            });
        }
    }

    startGame() {
        console.log('🎯 Iniciando novo jogo...');
        console.log('📊 Dificuldade atual:', this.difficulty);
        
        this.isGameActive = true;
        this.isPaused = false;
        
        const settings = this.difficultySettings[this.difficulty];
        console.log('⚙️ Configurações do jogo:', settings);
        
        if (!this.gameBoard) {
            console.error('❌ GameBoard não inicializado!');
            return;
        }
        
        this.gameBoard.createBoard(settings.pairs);
        
        this.timer.start();
        this.updateUI();
        
        console.log('✅ Jogo iniciado com sucesso!');
    }

    togglePause() {
        if (!this.isGameActive) return;
        
        this.isPaused = !this.isPaused;
        
        if (this.isPaused) {
            this.timer.pause();
        } else {
            this.timer.start();
        }
        
        this.updateUI();
    }

    handleCardClick(cardId) {
        const cardFlipped = this.gameBoard.handleCardClick(cardId, (isMatch) => {
            if (isMatch) {
                const timeBonus = Math.max(0, this.difficultySettings[this.difficulty].timeBonus - this.timer.getElapsedSeconds());
                this.scoreManager.addPoints(100, timeBonus);
                
                if (this.gameBoard.isComplete()) {
                    this.completeLevel();
                }
            }
        });
        
        // Incrementar jogadas a cada clique em uma carta
        if (cardFlipped) {
            this.scoreManager.incrementMoves();
        }
    }

    completeLevel() {
        this.timer.pause();
        
        const stats = this.scoreManager.getStats();
        const timeBonus = Math.max(0, 300 - this.timer.getElapsedSeconds());
        this.scoreManager.addPoints(timeBonus * 10);
        
        // Mostrar modal de conclusão
        document.getElementById('gameComplete').style.display = 'block';
        
        // Verificar vitória (após completar 5 níveis)
        if (stats.level === 5) {
            setTimeout(() => {
                document.getElementById('gameComplete').style.display = 'none';
                this.showVictoryScreen(stats);
            }, 2000);
        }
    }

    showVictoryScreen(stats) {
        console.log('🏆 Exibindo tela de vitória com stats:', stats);
        
        // Popular as informações na tela de vitória
        const finalLevelElement = document.getElementById('finalLevel');
        const totalTimeElement = document.getElementById('totalTime');
        const totalMovesElement = document.getElementById('totalMoves');
        const finalScoreElement = document.getElementById('finalScore');
        
        if (finalLevelElement) {
            finalLevelElement.textContent = stats.level;
            console.log('✅ Nível final definido:', stats.level);
        }
        
        if (totalTimeElement) {
            totalTimeElement.textContent = this.timer.getFormattedTime();
            console.log('✅ Tempo total definido:', this.timer.getFormattedTime());
        }
        
        if (totalMovesElement) {
            totalMovesElement.textContent = stats.moves;
            console.log('✅ Movimentos totais definidos:', stats.moves);
        }
        
        if (finalScoreElement) {
            finalScoreElement.textContent = stats.score;
            console.log('✅ Pontuação final definida:', stats.score);
        }
        
        // Exibir a tela de vitória
        const victoryScreen = document.getElementById('victoryScreen');
        if (victoryScreen) {
            victoryScreen.style.display = 'flex';
            console.log('✅ Tela de vitória exibida');
        } else {
            console.error('❌ Elemento victoryScreen não encontrado');
        }
    }
    


    nextLevel() {
        document.getElementById('gameComplete').style.display = 'none';
        this.scoreManager.nextLevel();
        this.timer.reset();
        this.startGame();
    }

    restartGame() {
        // Fechar todos os modais
        document.querySelectorAll('.modal-overlay').forEach(modal => {
            modal.style.display = 'none';
        });
        
        // Fechar modal de conclusão de nível
        const gameCompleteModal = document.getElementById('gameComplete');
        if (gameCompleteModal) {
            gameCompleteModal.style.display = 'none';
        }
        
        // Fechar tela de vitória
        const victoryScreen = document.getElementById('victoryScreen');
        if (victoryScreen) {
            victoryScreen.style.display = 'none';
        }
        
        this.isGameActive = false;
        this.isPaused = false;
        this.timer.reset();
        this.scoreManager.reset();
        this.gameBoard.boardElement.innerHTML = '';
        this.updateUI();
        
        // Iniciar novo jogo automaticamente
        this.startGame();
    }

    showHint() {
        if (this.isGameActive && !this.isPaused) {
            this.gameBoard.showHint();
            // Penalidade por usar dica
            this.scoreManager.addPoints(-20);
        }
    }



    updateUI() {
        const startBtn = document.getElementById('startBtn');
        const pauseBtn = document.getElementById('pauseBtn');
        const hintBtn = document.getElementById('hintBtn');
        
        startBtn.textContent = this.isGameActive ? 'Reiniciar' : 'Novo Jogo';
        pauseBtn.textContent = this.isPaused ? '▶️ Continuar' : '⏸️ Pausar';
        pauseBtn.disabled = !this.isGameActive;
        hintBtn.disabled = !this.isGameActive || this.isPaused;
        
        // Atualizar opacidade do tabuleiro quando pausado
        this.gameBoard.boardElement.style.opacity = this.isPaused ? '0.5' : '1';
    }
}

// Inicializar o jogo quando a página carregar
// Função para verificar se elementos essenciais existem
function checkRequiredElements() {
    const required = ['gameBoard', 'startBtn', 'timer', 'moves', 'score', 'currentLevel'];
    return required.every(id => {
        const element = document.getElementById(id);
        if (!element) {
            console.log(`❌ Elemento não encontrado: ${id}`);
            return false;
        }
        return true;
    });
}

// Função de inicialização com verificação robusta
function initMemoryGame() {
    console.log('🎮 Tentando inicializar jogo...');
    
    if (window.memoryGameInstance) {
        console.log('ℹ️ Jogo já inicializado');
        return;
    }
    
    if (!checkRequiredElements()) {
        console.log('⏳ Elementos ainda não disponíveis, tentando novamente...');
        setTimeout(initMemoryGame, 200);
        return;
    }
    
    try {
        console.log('✅ Todos os elementos encontrados, criando instância do jogo...');
        new MemoryGame();
        console.log('🎉 Jogo inicializado com sucesso!');
    } catch (error) {
        console.error('❌ Erro na inicialização:', error);
        setTimeout(initMemoryGame, 500);
    }
}

// Múltiplas estratégias de inicialização
(function() {
    console.log('📋 Estado do documento:', document.readyState);
    
    // Estratégia 1: Se DOM já está pronto
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
        console.log('📄 DOM já está pronto, iniciando imediatamente');
        setTimeout(initMemoryGame, 100);
    }
    
    // Estratégia 2: DOMContentLoaded
    document.addEventListener('DOMContentLoaded', function() {
        console.log('📄 DOMContentLoaded disparado');
        setTimeout(initMemoryGame, 200);
    });
    
    // Estratégia 3: window.onload (fallback)
    window.addEventListener('load', function() {
        console.log('🌐 Window load disparado');
        setTimeout(initMemoryGame, 300);
    });
    
    // Estratégia 4: Timeout de segurança
    setTimeout(() => {
        if (!window.memoryGameInstance) {
            console.log('🚨 Timeout de segurança - forçando inicialização');
            initMemoryGame();
        }
    }, 2000);
})();