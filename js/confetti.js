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
                '#c9a96e',
                '#d4a574',
                '#f5e6d3',
                '#e8d4b8',
                '#b8956a'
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
            if (this.particles.length < 50 && Math.random() > 0.7) {
                this.particles.push(this.createParticle());
            }
            
            this.particles = this.particles.filter(p => {
                p.y += p.speedY;
                p.x += p.speedX;
                p.rotation += p.rotationSpeed;
                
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
            
            setTimeout(() => this.stop(), 10000);
        }
        
        stop() {
            this.running = false;
            if (this.animationId) {
                cancelAnimationFrame(this.animationId);
            }
            
            const fadeOut = () => {
                this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            };
            setTimeout(fadeOut, 500);
        }
    }
    
    window.confetti = new Confetti();
})();
