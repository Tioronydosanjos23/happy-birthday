# Happy Birthday Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use compose:subagent (recommended) or compose:execute to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesenhar completamente o site de aniversário com visual elegante, código moderno e melhor experiência

**Architecture:** Reescrever do zero com HTML semântico, CSS moderno (Grid/Flexbox, variáveis), JavaScript vanilla ES6+, mantendo funcionalidades existentes (música, confetti, personalização URL)

**Tech Stack:** HTML5 semântico, CSS3 (Grid/Flexbox, custom properties), JavaScript ES6+ vanilla, Canvas API para confetti

---

## File Structure

```
happy-birthday-master/
├── index.html          ← Principal (reescrito)
├── css/
│   └── style.css       ← CSS principal (novo)
├── js/
│   ├── confetti.js     ← Efeito confetti (simplificado)
│   ├── effects.js      ← Efeitos visuais (neve, typing)
│   └── main.js         ← Lógica principal
├── img/                ← Imagens (manter existentes)
├── music.mp3           ← Música (manter)
└── README.md           ← Atualizar
```

---

### Task 1: Criar estrutura HTML semântica

**Covers:** [S1, S2]

**Files:**
- Create: `index.html`
- Modify: `css/style.css` (novo)

- [ ] **Step 1: Criar HTML semântico**

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Site de aniversário personalizado com efeitos visuais elegantes">
    <meta property="og:title" content="Feliz Aniversário!">
    <meta property="og:description" content="Uma mensagem especial para você">
    <meta property="og:type" content="website">
    <title>Feliz Aniversário</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Inter:wght@300;400;500&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <!-- Tela de Personalização -->
    <section id="customize" class="screen active" aria-label="Personalizar mensagem">
        <div class="container">
            <header class="header">
                <h1 class="title">🎂</h1>
                <p class="subtitle">Crie sua mensagem de aniversário</p>
            </header>
            
            <form id="customize-form" class="form">
                <div class="form-group">
                    <label for="name-input">Nome</label>
                    <input 
                        type="text" 
                        id="name-input" 
                        name="name" 
                        placeholder="Digite o nome"
                        required
                        autocomplete="name"
                    >
                </div>
                
                <div class="form-group">
                    <label for="message-input">Mensagem (opcional)</label>
                    <textarea 
                        id="message-input" 
                        name="message" 
                        placeholder="Escreva uma mensagem especial"
                        rows="3"
                    ></textarea>
                </div>
                
                <button type="submit" class="btn btn-primary">
                    Criar Mensagem
                </button>
            </form>
            
            <p class="hint">
                Ou use um link: <code>index.html?name=Nome</code>
            </p>
        </div>
    </section>

    <!-- Tela Principal -->
    <section id="main" class="screen" aria-label="Mensagem de aniversário">
        <div class="container">
            <header class="header">
                <h1 id="name-display" class="name"></h1>
                <p class="wish">Feliz Aniversário!</p>
            </header>
            
            <main class="content">
                <div id="message-display" class="message"></div>
                
                <div class="cake-container">
                    <img src="img/cake.gif" alt="Bolo de aniversário" class="cake">
                </div>
            </main>
            
            <footer class="footer">
                <button id="play-music" class="btn btn-secondary" aria-label="Tocar música">
                    🎵 Tocar Música
                </button>
            </footer>
        </div>
        
        <canvas id="confetti-canvas" aria-hidden="true"></canvas>
    </section>

    <!-- Áudio -->
    <audio id="background-music" loop preload="metadata">
        <source src="music.mp3" type="audio/mpeg">
        Seu navegador não suporta áudio.
    </audio>

    <script src="js/confetti.js"></script>
    <script src="js/effects.js"></script>
    <script src="js/main.js"></script>
</body>
</html>
```

- [ ] **Step 2: Criar CSS base com variáveis**

```css
:root {
    /* Cores elegantes */
    --color-primary: #c9a96e;
    --color-primary-dark: #a67c52;
    --color-secondary: #f5e6d3;
    --color-accent: #d4a574;
    --color-text: #2d2d2d;
    --color-text-light: #6b6b6b;
    --color-background: #faf8f5;
    --color-white: #ffffff;
    
    /* Tipografia */
    --font-display: 'Playfair Display', Georgia, serif;
    --font-body: 'Inter', -apple-system, sans-serif;
    
    /* Espaçamento */
    --space-xs: 0.25rem;
    --space-sm: 0.5rem;
    --space-md: 1rem;
    --space-lg: 1.5rem;
    --space-xl: 2rem;
    --space-2xl: 3rem;
    
    /* Bordas */
    --radius-sm: 4px;
    --radius-md: 8px;
    --radius-lg: 12px;
    
    /* Sombras */
    --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
    --shadow-md: 0 4px 6px rgba(0,0,0,0.07);
    --shadow-lg: 0 10px 25px rgba(0,0,0,0.1);
    
    /* Transições */
    --transition-fast: 150ms ease;
    --transition-normal: 300ms ease;
}

/* Reset e base */
*, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

html {
    font-size: 16px;
    scroll-behavior: smooth;
}

body {
    font-family: var(--font-body);
    color: var(--color-text);
    background: var(--color-background);
    line-height: 1.6;
    min-height: 100vh;
    overflow-x: hidden;
}

/* Container */
.container {
    max-width: 600px;
    margin: 0 auto;
    padding: var(--space-lg);
}

/* Telas */
.screen {
    display: none;
    min-height: 100vh;
    animation: fadeIn 0.5s ease;
}

.screen.active {
    display: flex;
    align-items: center;
    justify-content: center;
}

/* Header */
.header {
    text-align: center;
    margin-bottom: var(--space-2xl);
}

.title {
    font-size: 4rem;
    margin-bottom: var(--space-md);
    animation: bounce 2s infinite;
}

.subtitle {
    font-family: var(--font-display);
    font-size: 1.25rem;
    color: var(--color-text-light);
}

/* Formulário */
.form {
    background: var(--color-white);
    padding: var(--space-xl);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-lg);
}

.form-group {
    margin-bottom: var(--space-lg);
}

.form-group label {
    display: block;
    font-weight: 500;
    margin-bottom: var(--space-sm);
    color: var(--color-text);
}

.form-group input,
.form-group textarea {
    width: 100%;
    padding: var(--space-md);
    border: 2px solid var(--color-secondary);
    border-radius: var(--radius-md);
    font-family: var(--font-body);
    font-size: 1rem;
    transition: border-color var(--transition-fast);
}

.form-group input:focus,
.form-group textarea:focus {
    outline: none;
    border-color: var(--color-primary);
}

.form-group textarea {
    resize: vertical;
    min-height: 80px;
}

/* Botões */
.btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-sm);
    padding: var(--space-md) var(--space-xl);
    border: none;
    border-radius: var(--radius-md);
    font-family: var(--font-body);
    font-size: 1rem;
    font-weight: 500;
    cursor: pointer;
    transition: all var(--transition-fast);
}

.btn-primary {
    width: 100%;
    background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
    color: var(--color-white);
}

.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-md);
}

.btn-secondary {
    background: var(--color-white);
    color: var(--color-primary);
    border: 2px solid var(--color-primary);
}

.btn-secondary:hover {
    background: var(--color-primary);
    color: var(--color-white);
}

/* Dica */
.hint {
    text-align: center;
    margin-top: var(--space-lg);
    color: var(--color-text-light);
    font-size: 0.875rem;
}

.hint code {
    background: var(--color-secondary);
    padding: var(--space-xs) var(--space-sm);
    border-radius: var(--radius-sm);
    font-family: monospace;
}

/* Tela Principal */
#main .container {
    text-align: center;
}

.name {
    font-family: var(--font-display);
    font-size: clamp(2rem, 8vw, 4rem);
    color: var(--color-primary);
    margin-bottom: var(--space-md);
    animation: glow 2s ease-in-out infinite alternate;
}

.wish {
    font-family: var(--font-display);
    font-size: 1.5rem;
    color: var(--color-text-light);
    margin-bottom: var(--space-2xl);
}

.message {
    font-size: 1.25rem;
    line-height: 1.8;
    margin-bottom: var(--space-2xl);
    min-height: 60px;
}

.cake-container {
    margin-bottom: var(--space-2xl);
}

.cake {
    width: 150px;
    height: auto;
    animation: float 3s ease-in-out infinite;
}

/* Canvas confetti */
#confetti-canvas {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 1000;
}

/* Animações */
@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

@keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
}

@keyframes glow {
    from { text-shadow: 0 0 5px rgba(201, 169, 110, 0.5); }
    to { text-shadow: 0 0 20px rgba(201, 169, 110, 0.8); }
}

@keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
}

/* Responsivo */
@media (max-width: 480px) {
    .container {
        padding: var(--space-md);
    }
    
    .form {
        padding: var(--space-lg);
    }
    
    .title {
        font-size: 3rem;
    }
}

/* Preferências de movimento */
@media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
}
```

- [ ] **Step 3: Verificar estrutura**

Abrir `index.html` no navegador e verificar:
- Layout responsivo
- Formulário funcional
- Fontes carregadas
- Cores aplicadas

---

### Task 2: Criar JavaScript principal (main.js)

**Covers:** [S3, S4]

**Files:**
- Create: `js/main.js`

- [ ] **Step 1: Criar main.js com lógica de personalização**

```javascript
// main.js - Lógica principal do site

(function() {
    'use strict';
    
    // Elementos do DOM
    const screens = {
        customize: document.getElementById('customize'),
        main: document.getElementById('main')
    };
    
    const elements = {
        form: document.getElementById('customize-form'),
        nameInput: document.getElementById('name-input'),
        messageInput: document.getElementById('message-input'),
        nameDisplay: document.getElementById('name-display'),
        messageDisplay: document.getElementById('message-display'),
        playMusic: document.getElementById('play-music'),
        music: document.getElementById('background-music')
    };
    
    // Estado
    let musicPlaying = false;
    
    // Inicialização
    function init() {
        // Verificar URL params
        const params = new URLSearchParams(window.location.search);
        const urlName = params.get('name');
        const urlMessage = params.get('message');
        
        if (urlName) {
            startExperience(urlName, urlMessage || '');
        } else {
            showScreen('customize');
            setupForm();
        }
        
        setupMusic();
    }
    
    // Mostrar tela
    function showScreen(name) {
        Object.values(screens).forEach(screen => {
            screen.classList.remove('active');
        });
        screens[name].classList.add('active');
    }
    
    // Configurar formulário
    function setupForm() {
        elements.form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = elements.nameInput.value.trim();
            const message = elements.messageInput.value.trim();
            
            if (name) {
                // Atualizar URL sem recarregar
                const url = new URL(window.location);
                url.searchParams.set('name', name);
                if (message) {
                    url.searchParams.set('message', message);
                }
                window.history.pushState({}, '', url);
                
                startExperience(name, message);
            }
        });
    }
    
    // Iniciar experiência
    function startExperience(name, message) {
        // Usar textContent por segurança (XSS prevention)
        elements.nameDisplay.textContent = name;
        
        if (message) {
            elements.messageDisplay.textContent = message;
        } else {
            elements.messageDisplay.textContent = 
                `Desejamos um dia maravlhoso, ${name}! ` +
                `Que todos os seus sonhos se realizem.`;
        }
        
        showScreen('main');
        
        // Iniciar confetti após um breve delay
        setTimeout(() => {
            if (window.confetti) {
                window.confetti.start();
            }
        }, 500);
    }
    
    // Configurar música
    function setupMusic() {
        elements.playMusic.addEventListener('click', function() {
            if (musicPlaying) {
                elements.music.pause();
                elements.playMusic.textContent = '🎵 Tocar Música';
            } else {
                elements.music.play().catch(err => {
                    console.log('Áudio bloqueado:', err);
                    elements.playMusic.textContent = '🎵 Clique para tocar';
                });
                elements.playMusic.textContent = '⏸️ Pausar';
            }
            musicPlaying = !musicPlaying;
        });
    }
    
    // Iniciar quando DOM estiver pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
```

- [ ] **Step 2: Testar fluxo principal**

Abrir `index.html` no navegador:
1. Formulário deve aparecer
2. Preencher nome e enviar
3. Tela deve mudar para mensagem
4. Nome deve aparecer na mensagem

- [ ] **Step 3: Testar personalização via URL**

Acessar: `index.html?name=Maria&message=Parabéns!`
- Deve pular formulário e mostrar mensagem diretamente

---

### Task 3: Criar efeito confetti simplificado

**Covers:** [S5]

**Files:**
- Create: `js/confetti.js`

- [ ] **Step 1: Criar confetti.js com Canvas API**

```javascript
// confetti.js - Efeito confetti elegante

(function() {
    'use strict';
    
    class Confetti {
        constructor() {
            this.canvas = document.getElementById('confetti-canvas');
            this.ctx = this.canvas.getContext('2d');
            this.particles = [];
            this.animationId = null;
            this.running = false;
            
            this.colors = [
                '#c9a96e', // dourado
                '#d4a574', // bronze
                '#f5e6d3', // creme
                '#e8d4b8', // bege
                '#b8956a'  // marrom claro
            ];
            
            this.resize();
            window.addEventListener('resize', () => this.resize());
        }
        
        resize() {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        }
        
        createParticle() {
            return {
                x: Math.random() * this.canvas.width,
                y: -10,
                size: Math.random() * 8 + 4,
                color: this.colors[Math.floor(Math.random() * this.colors.length)],
                speedY: Math.random() * 3 + 2,
                speedX: Math.random() * 2 - 1,
                rotation: Math.random() * 360,
                rotationSpeed: Math.random() * 10 - 5,
                opacity: 1
            };
        }
        
        update() {
            // Adicionar novas partículas
            if (this.particles.length < 50 && Math.random() > 0.7) {
                this.particles.push(this.createParticle());
            }
            
            // Atualizar partículas existentes
            this.particles = this.particles.filter(p => {
                p.y += p.speedY;
                p.x += p.speedX;
                p.rotation += p.rotationSpeed;
                
                // Fade out quando chegar perto do final
                if (p.y > this.canvas.height - 100) {
                    p.opacity -= 0.02;
                }
                
                return p.opacity > 0 && p.y < this.canvas.height + 20;
            });
        }
        
        draw() {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            
            this.particles.forEach(p => {
                this.ctx.save();
                this.ctx.translate(p.x, p.y);
                this.ctx.rotate(p.rotation * Math.PI / 180);
                this.ctx.globalAlpha = p.opacity;
                this.ctx.fillStyle = p.color;
                this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size / 2);
                this.ctx.restore();
            });
        }
        
        animate() {
            if (!this.running) return;
            
            this.update();
            this.draw();
            this.animationId = requestAnimationFrame(() => this.animate());
        }
        
        start() {
            if (this.running) return;
            
            this.running = true;
            this.animate();
            
            // Parar após 10 segundos
            setTimeout(() => this.stop(), 10000);
        }
        
        stop() {
            this.running = false;
            if (this.animationId) {
                cancelAnimationFrame(this.animationId);
            }
            
            // Fade out gradual
            const fadeOut = () => {
                this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            };
            setTimeout(fadeOut, 500);
        }
    }
    
    // Disponibilizar globalmente
    window.confetti = new Confetti();
})();
```

- [ ] **Step 2: Testar confetti**

Após enviar formulário, confetti deve:
- Aparecer com partículas caindo
- Cores douradas/bronze
- Parar após 10 segundos

---

### Task 4: Criar efeitos visuais (neve, typing)

**Covers:** [S6]

**Files:**
- Create: `js/effects.js`

- [ ] **Step 1: Criar effects.js com efeitos opcionais**

```javascript
// effects.js - Efeitos visuais opcionais

(function() {
    'use strict';
    
    // Efeito de neve sutil (opcional)
    class SnowEffect {
        constructor() {
            this.canvas = document.createElement('canvas');
            this.canvas.id = 'snow-canvas';
            this.canvas.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
                z-index: 999;
            `;
            document.body.appendChild(this.canvas);
            
            this.ctx = this.canvas.getContext('2d');
            this.flakes = [];
            this.running = false;
            
            this.resize();
            window.addEventListener('resize', () => this.resize());
        }
        
        resize() {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        }
        
        createFlake() {
            return {
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 3 + 1,
                speedY: Math.random() * 1 + 0.5,
                speedX: Math.random() * 0.5 - 0.25,
                opacity: Math.random() * 0.5 + 0.3
            };
        }
        
        update() {
            if (this.flakes.length < 30) {
                this.flakes.push(this.createFlake());
            }
            
            this.flakes = this.flakes.filter(f => {
                f.y += f.speedY;
                f.x += f.speedX;
                
                if (f.y > this.canvas.height) {
                    f.y = -5;
                    f.x = Math.random() * this.canvas.width;
                }
                
                return true;
            });
        }
        
        draw() {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            
            this.flakes.forEach(f => {
                this.ctx.beginPath();
                this.ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
                this.ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
                this.ctx.fill();
            });
        }
        
        animate() {
            if (!this.running) return;
            
            this.update();
            this.draw();
            requestAnimationFrame(() => this.animate());
        }
        
        start() {
            this.running = true;
            this.animate();
        }
        
        stop() {
            this.running = false;
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }
    
    // Efeito de digitação simples
    class TypeWriter {
        constructor(element, texts, speed = 100) {
            this.element = element;
            this.texts = texts;
            this.speed = speed;
            this.textIndex = 0;
            this.charIndex = 0;
            this.isDeleting = false;
            this.loop = true;
        }
        
        type() {
            const currentText = this.texts[this.textIndex];
            
            if (this.isDeleting) {
                this.element.textContent = currentText.substring(0, this.charIndex - 1);
                this.charIndex--;
            } else {
                this.element.textContent = currentText.substring(0, this.charIndex + 1);
                this.charIndex++;
            }
            
            let typeSpeed = this.speed;
            
            if (this.isDeleting) {
                typeSpeed /= 2;
            }
            
            if (!this.isDeleting && this.charIndex === currentText.length) {
                typeSpeed = 2000; // Pausa no final
                this.isDeleting = true;
            } else if (this.isDeleting && this.charIndex === 0) {
                this.isDeleting = false;
                this.textIndex = (this.textIndex + 1) % this.texts.length;
                typeSpeed = 500;
            }
            
            setTimeout(() => this.type(), typeSpeed);
        }
        
        start() {
            this.type();
        }
    }
    
    // Disponibilizar globalmente
    window.SnowEffect = SnowEffect;
    window.TypeWriter = TypeWriter;
})();
```

- [ ] **Step 2: Integrar efeitos no main.js**

Adicionar no final de `main.js`:

```javascript
// Adicionar após startExperience()
function initEffects() {
    // Neve sutil (opcional - pode ser removido se não quiser)
    // const snow = new SnowEffect();
    // snow.start();
}

// Chamar após mostrar tela principal
// Dentro de startExperience(), após showScreen('main'):
// initEffects();
```

---

### Task 5: Atualizar README e limpar arquivos antigos

**Covers:** [S7]

**Files:**
- Modify: `README.md`
- Delete: `js/jquery.js`, `js/typed.min.js`, `js/script.js`, `style.css`

- [ ] **Step 1: Atualizar README.md**

```markdown
# Happy Birthday 🎂

Site de aniversário personalizado com visual elegante e efeitos visuais.

## Características

- Visual elegante e sofisticado
- Personalização via formulário ou URL
- Efeito confetti com cores douradas
- Música de fundo (opcional)
- Totalmente responsivo
- Acessível (WCAG AA)
- Código moderno (sem jQuery)

## Como Usar

### Personalização via formulário
1. Abra `index.html`
2. Digite o nome e mensagem
3. Clique em "Criar Mensagem"

### Personalização via URL
Acesse: `index.html?name=Nome&message=Mensagem`

## Estrutura

```
├── index.html      ← Página principal
├── css/
│   └── style.css   ← Estilos
├── js/
│   ├── main.js     ← Lógica principal
│   ├── confetti.js ← Efeito confetti
│   └── effects.js  ← Efeitos visuais
├── img/            ← Imagens
└── music.mp3       ← Música
```

## Tecnologias

- HTML5 semântico
- CSS3 (Grid, Flexbox, Custom Properties)
- JavaScript ES6+ vanilla
- Canvas API

## Licença

MIT
```

- [ ] **Step 2: Remover arquivos antigos**

```bash
# Navegar até o diretório
cd "D:\Projectos 2\Florencio\happy-birthday-master"

# Remover arquivos jQuery e script antigo
Remove-Item js/jquery.js -ErrorAction SilentlyContinue
Remove-Item js/typed.min.js -ErrorAction SilentlyContinue
Remove-Item js/script.js -ErrorAction SilentlyContinue
Remove-Item style.css -ErrorAction SilentlyContinue
```

- [ ] **Step 3: Verificar funcionamento**

1. Abrir `index.html` no navegador
2. Testar formulário de personalização
3. Testar URL params
4. Verificar confetti
5. Testar música
6. Verificar responsivo (Ferramentas de desenvolvedor)

---

### Task 6: Testes e validação

**Covers:** [S8]

**Files:**
- None (testes manuais)

- [ ] **Step 1: Testar acessibilidade**

Verificar:
- Contraste de cores (ferramentas de desenvolvedor)
- Navegação por teclado (Tab)
- Labels nos formulários
- Alt texts nas imagens

- [ ] **Step 2: Testar performance**

Verificar:
- Lighthouse audit (Chrome DevTools)
- Tempo de carregamento
- Sem erros no console

- [ ] **Step 3: Testar compatibilidade**

Verificar em:
- Chrome
- Firefox
- Safari
- Edge
- Mobile (Chrome Safari)

- [ ] **Step 4: Commit final**

```bash
git add .
git commit -m "feat: redesign completo com visual elegante e código moderno"
```
