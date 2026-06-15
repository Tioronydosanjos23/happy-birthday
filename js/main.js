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
                `Desejamos um dia maravilhoso, ${name}! ` +
                `Que todos os seus sonhos se realizem.`;
        }
        
        showScreen('main');
        
        // Iniciar efeitos visuais
        initEffects();
        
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
    
    // Adicionar após startExperience()
    function initEffects() {
        // Neve sutil (opcional - pode ser removido se não quiser)
        // const snow = new SnowEffect();
        // snow.start();
    }

    // Iniciar quando DOM estiver pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
