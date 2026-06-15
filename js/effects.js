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