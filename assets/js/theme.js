document.addEventListener('DOMContentLoaded', function() {
    let canvas, ctx, particles = [], animationId;
    const settings = JSON.parse(localStorage.getItem('everestSettings')) || {
        theme: 'everest'
    };

    function applyTheme(theme) {
        document.body.className = '';
        if (theme === 'useawp') {
            document.body.classList.add('useawp');
            initParticles();
        } else if (theme === 'cherryblossom') {
            document.body.classList.add('cherryblossom');
            destroyParticles();
        } else {
            destroyParticles();
        }
    }
    
    applyTheme(settings.theme);
    window.addEventListener('settingsChanged', function(e) {
        if (e.detail.theme) {
            applyTheme(e.detail.theme);
        }
    });
    
    function initParticles() {
        destroyParticles();
        
        canvas = document.createElement('canvas');
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '0';
        document.body.appendChild(canvas);
        
        ctx = canvas.getContext('2d');
        resizeCanvas();
        for (let i = 0; i < 100; i++) {
            particles.push(createParticle());
        }
        
        window.addEventListener('resize', resizeCanvas);
        animate();
    }
    
    function destroyParticles() {
        if (animationId) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
        if (canvas && canvas.parentNode) {
            canvas.parentNode.removeChild(canvas);
        }
        canvas = null;
        ctx = null;
        particles = [];
    }
    
    function resizeCanvas() {
        if (!canvas) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    function createParticle() {
        return {
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            radius: Math.random() * 3 + 2,
            speedX: Math.random() * 2.5 + 1,
            speedY: Math.random() * 4 - 2,
            opacity: Math.random() * 0.5 + 0.3
        };
    }
    
    function animate() {
        if (!ctx || !canvas) return;
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            if (particle.y - particle.radius < 0 || particle.y + particle.radius > canvas.height) {
                particle.speedY *= -1;
            }
            
            if (particle.x - particle.radius > canvas.width) {
                particle.x = -particle.radius;
                particle.y = Math.random() * canvas.height;
            }
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`;
            ctx.fill();
        });
        
        animationId = requestAnimationFrame(animate);
    }
});
