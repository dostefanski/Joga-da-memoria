# 🧠 Jogo da Memória

Um jogo da memória moderno e responsivo desenvolvido com HTML, CSS e JavaScript vanilla. Desafie sua mente com três níveis de dificuldade e um sistema de pontuação dinâmico!

## 📸 Screenshots

### Tela Inicial
![Tela Inicial](screenshots/tela-inicial.png)
*Tela inicial com design moderno e seleção de dificuldade*

### Jogo em Andamento
![Gameplay](screenshots/tela-jogo.png)
*Interface do jogo com cartas, timer e controles*

### Tela de Vitória
![Tela de Vitória](screenshots/tela-vitoria.png)
*Modal de conclusão com estatísticas e opções*

### Versão Mobile
![Mobile](screenshots/mobile-version.png)
*Layout totalmente responsivo para dispositivos móveis*

## ✨ Funcionalidades

### 🎮 Mecânicas do Jogo
- **Três níveis de dificuldade**: Fácil (4x3), Médio (4x4), Difícil (6x5)
- **Sistema de cartas**: Pares de emojis temáticos organizados aleatoriamente
- **Mecânica de combinação**: Encontre todos os pares para vencer
- **Feedback visual**: Animações suaves para acertos e erros
- **Progressão de níveis**: Avance automaticamente após completar cada nível

### ⏱️ Sistema de Timer
- **Cronômetro em tempo real**: Acompanhe seu tempo de jogo
- **Função pausar/despausar**: Pause o jogo quando necessário
- **Exibição formatada**: Timer no formato MM:SS
- **Bônus de tempo**: Pontos extras para conclusão rápida

### 🎯 Sistema de Pontuação
- **Pontuação base**: 100 pontos por par encontrado
- **Bônus de tempo**: Pontos extras baseados na velocidade
- **Multiplicador de nível**: Pontuação aumenta com a dificuldade
- **Penalidades**: Redução por tentativas incorretas
- **Sistema de níveis**: Progressão baseada na pontuação acumulada

### 💡 Sistema de Dicas
1. **Revelar Cartas** (💡): Mostra temporariamente cartas não combinadas (-10 pontos)
2. **Pausar Jogo** (⏸️): Pausa/despausa o cronômetro
3. **Reset Jogo** (🔄): Reinicia o nível atual

### 📱 Design Responsivo
- **Layout adaptativo**: Funciona perfeitamente em desktop, tablet e mobile
- **Breakpoints otimizados**:
  - Desktop Grande (1200px+)
  - Desktop Médio (992px - 1199px)
  - Tablet Landscape (768px - 991px)
  - Tablet Portrait (576px - 767px)
  - Mobile Large (408px - 575px)
  - Mobile Small (até 407px)
- **Interface touch-friendly**: Cartas otimizadas para toque
- **Otimizações mobile**: Menos cartas flutuantes para melhor performance

### 🎨 Interface Visual
- **Tema gradiente moderno**: Design elegante com cores vibrantes
- **Cartas flutuantes**: Animação de fundo dinâmica
- **Animações suaves**: Transições e efeitos visuais polidos
- **Backdrop blur**: Efeitos de desfoque modernos
- **Modais informativos**: Telas de ajuda e vitória

## 🚀 Como Jogar

1. **Acesse o jogo**: Abra o arquivo `index.html` no seu navegador
2. **Escolha o nível**: Selecione entre Fácil, Médio ou Difícil
3. **Encontre os pares**: Clique nas cartas para virá-las
4. **Use as dicas**: Utilize as dicas disponíveis quando necessário
5. **Complete o nível**: Encontre todos os pares para avançar!

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e acessível
- **CSS3**:
  - Flexbox e Grid Layout
  - Media Queries para responsividade
  - Animações e transições CSS
  - Gradientes e efeitos visuais
  - Backdrop filter para efeitos modernos
- **JavaScript ES6+**:
  - Classes e módulos organizados
  - Event Listeners otimizados
  - Manipulação avançada do DOM
  - Gerenciamento de estado do jogo

## 📁 Estrutura do Projeto

```
jogo-da-memoria/
├── index.html          # Página inicial
├── game.html           # Página do jogo
├── home.css           # Estilos da página inicial
├── style.css          # Estilos da página do jogo
├── common.css         # Estilos compartilhados
├── home.js            # Lógica da página inicial
├── script.js          # Lógica principal do jogo
├── logo sem texto.png # Logo do projeto
├── images/            # Imagens SVG das telas
├── screenshots/       # Screenshots do jogo
└── README.md          # Documentação
```

## 🎯 Características Técnicas

### Classes Principais
- **GameTimer**: Gerenciamento do cronômetro
- **ScoreManager**: Sistema de pontuação e níveis
- **Card**: Representação e animação das cartas
- **GameBoard**: Controle do tabuleiro e layout
- **MemoryGame**: Coordenação geral do jogo

### Performance
- **Código otimizado**: JavaScript vanilla para máxima performance
- **Event listeners consolidados**: Eliminação de duplicações
- **Sem dependências**: Não requer bibliotecas externas
- **Carregamento rápido**: Assets mínimos e otimizados

### Acessibilidade
- **Navegação por teclado**: Suporte para navegação via teclado
- **Contraste adequado**: Cores que atendem padrões de acessibilidade
- **Semântica HTML**: Estrutura acessível para leitores de tela

### Compatibilidade
- **Navegadores modernos**: Chrome, Firefox, Safari, Edge
- **Dispositivos móveis**: iOS e Android
- **Tablets**: Otimizado para tablets em orientação portrait e landscape

## 🔧 Instalação e Execução

1. **Clone o repositório**:
   ```bash
   git clone https://github.com/seu-usuario/jogo-da-memoria.git
   ```

2. **Navegue até o diretório**:
   ```bash
   cd jogo-da-memoria
   ```

3. **Abra no navegador**:
   - Abra o arquivo `index.html` diretamente no navegador
   - Ou use um servidor local:
     ```bash
     # Com Python
     python -m http.server 8000
     
     # Com Node.js
     npx serve .
     ```

## 🎮 Regras do Jogo

- **Objetivo**: Encontre todos os pares de cartas iguais
- **Mecânica**: Clique em duas cartas para virá-las
- **Combinação**: Se forem iguais, permanecem viradas
- **Erro**: Se diferentes, viram novamente após um breve delay
- **Vitória**: Complete todos os pares para avançar de nível
- **Dicas**: Use com moderação, pois custam pontos

## 🏆 Sistema de Pontuação Detalhado

| Ação | Pontos |
|------|--------|
| Par encontrado | +100 |
| Bônus de tempo | Variável |
| Tentativa incorreta | -5 |
| Usar dica | -10 |
| Completar nível | +200 |
| Multiplicador de nível | x1.5, x2, x2.5 |

## 🔮 Futuras Implementações

- [ ] Sistema de ranking online
- [ ] Modo multijogador
- [ ] Mais temas visuais
- [ ] Sistema de conquistas
- [ ] Integração com redes sociais
- [ ] Sons e efeitos sonoros
- [ ] Modo offline completo
- [ ] Estatísticas avançadas

## 🤝 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer um fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abrir um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Desenvolvedor

Desenvolvido por **Stefanski** com foco em:
- Código limpo e organizado
- Performance otimizada
- Experiência do usuário
- Design responsivo

---

*Divirta-se jogando e testando sua memória! 🧠✨*