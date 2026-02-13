/* --- Configuración General --- */
const CONFIG = {
    // El mensaje para Jhoselyn
    message: "Jhoselyn, \nEn este rincón del universo, el sol siempre sale para ti. \n\nNo importa cuánto cambie el mundo exterior, aquí he guardado un pedazo de mi corazón que florece con tu nombre. \n\nEres mi persona favorita y mi hogar. Te quiero. 💙",
    typeSpeed: 50, // Velocidad de escritura
    flowerCount: 35, // Más flores
    petalInterval: 300, // Más pétalos cayendo más frecuentemente
    
    // Frases flotantes románticas
    floatingPhrases: [
        "Te extraño...",
        "Eres especial ✨",
        "Pienso en ti 💭",
        "Mi persona favorita 💙",
        "Contigo todo es mejor",
        "Eres mi hogar 🏠",
        "Tu sonrisa ilumina mis días ☀️",
        "Eres única 🌟",
        "Te quiero mucho 💕",
        "Gracias por existir 🌸"
    ],
    
    // Frases al hacer click en tulipanes
    tulipPhrases: [
        "Como este tulipán, tú alegras mi vida 🌷",
        "Cada flor me recuerda a ti 💐",
        "Flores para la más hermosa 🌺",
        "Tu belleza supera cualquier jardín 🌸",
        "Eres la primavera de mi vida 🌼",
        "Como estas flores, mi cariño crece cada día 🌻",
        "Tú haces que todo florezca 🌹",
        "Eres el color de mi mundo 🎨",
        "Mi flor favorita eres tú 💮",
        "Contigo la vida florece 🌷"
    ],
    
    phraseInterval: 6000, // Cada 6 segundos aparece una frase
    butterflyCount: 5, // Cantidad de mariposas
    fireflyCount: 20 // Cantidad de luciérnagas
};

const app = {
    audio: document.getElementById('bg-music'),
    isPlaying: false,
    typeBox: document.getElementById('messageBox'),
    typingI: 0,
    welcomeScreen: document.getElementById('welcomeScreen'),
    gardenScreen: document.getElementById('gardenScreen'),
    resetBtn: document.getElementById('resetBtn'),
    isDayMode: false,
    phraseInterval: null,
    tulipPhraseElement: null,

    init() {
        // Iniciar fondo de estrellas
        particles.init();
        
        // Crear tooltip para tulipanes
        this.tulipPhraseElement = document.createElement('div');
        this.tulipPhraseElement.className = 'tulip-phrase';
        document.body.appendChild(this.tulipPhraseElement);
    },

    start() {
        // 1. Ocultar bienvenida
        this.welcomeScreen.classList.add('hidden');
        
        // 2. Mostrar jardín
        setTimeout(() => {
            this.welcomeScreen.style.display = 'none';
            this.gardenScreen.classList.add('visible');
            
            // 3. Iniciar música y animaciones
            this.playMusic();
            this.plantGarden();
            this.startPetalRain();
            this.startFloatingPhrases();
            this.createButterflies();
            this.createFireflies();
            
            // 4. Mostrar carta después de un momento
            setTimeout(() => {
                document.querySelector('.glass-card').classList.add('show');
                this.typeMessage();
            }, 2500);

        }, 1000);
    },

    reset() {
        // Ocultar jardín y botón
        this.gardenScreen.classList.remove('visible');
        this.resetBtn.classList.remove('visible');
        
        // Detener frases flotantes
        if (this.phraseInterval) {
            clearInterval(this.phraseInterval);
            this.phraseInterval = null;
        }
        
        // Pausar música
        if(this.audio) {
            this.audio.pause();
            this.audio.currentTime = 0;
        }
        this.isPlaying = false;
        document.getElementById('musicBtn').innerHTML = '🎵';

        // Restaurar estado inicial
        setTimeout(() => {
            this.gardenScreen.style.pointerEvents = 'none';
            this.welcomeScreen.style.display = 'flex';
            
            setTimeout(() => {
                this.welcomeScreen.classList.remove('hidden');
            }, 100);
            
            // Resetear texto
            this.typingI = 0;
            this.typeBox.innerHTML = "";
            
            // Ocultar carta y corazón
            document.querySelector('.glass-card').classList.remove('show');
            document.querySelector('.heart').classList.remove('visible');
            
            // Limpiar contenedores
            document.getElementById('gardenContainer').innerHTML = '';
            document.getElementById('petals-container').innerHTML = '';
            document.getElementById('floating-phrases-container').innerHTML = '';
            document.getElementById('butterflies-container').innerHTML = '';
            document.getElementById('fireflies-container').innerHTML = '';
        }, 1000);
    },

    playMusic() {
        if(this.audio) {
            this.audio.volume = 0.5;
            this.audio.play()
                .then(() => { this.isPlaying = true; })
                .catch(() => console.log("Reproducción automática bloqueada por el navegador"));
        }
    },

    toggleMusic() {
        const btn = document.getElementById('musicBtn');
        if (this.isPlaying) {
            this.audio.pause();
            btn.innerHTML = '🔇';
        } else {
            this.audio.play();
            btn.innerHTML = '🎵';
        }
        this.isPlaying = !this.isPlaying;
    },

    toggleMode() {
        this.isDayMode = !this.isDayMode;
        const btn = document.getElementById('modeBtn');
        
        if (this.isDayMode) {
            document.body.classList.add('day-mode');
            btn.innerHTML = '🌙';
        } else {
            document.body.classList.remove('day-mode');
            btn.innerHTML = '☀️';
        }
    },

    plantGarden() {
        const container = document.getElementById('gardenContainer');
        const { flowerCount } = CONFIG;

        container.innerHTML = ''; 

        // Paleta de colores realistas de tulipanes
        const colorPalette = [
            { c1: "#ff4d4d", c2: "#b30000", name: "rojo" },
            { c1: "#ff99cc", c2: "#ff1a8c", name: "rosa" },
            { c1: "#ffff66", c2: "#ffcc00", name: "amarillo" },
            { c1: "#ff8533", c2: "#e64a19", name: "naranja" },
            { c1: "#cc99ff", c2: "#9933ff", name: "morado" },
            { c1: "#c2e9fb", c2: "#a1c4fd", name: "azul" },
            { c1: "#ffffff", c2: "#e0e0e0", name: "blanco" },
            { c1: "#ffb3e6", c2: "#ff66cc", name: "rosa-fuerte" }
        ];

        for (let i = 0; i < flowerCount; i++) {
            const svgNS = "http://www.w3.org/2000/svg";
            const svg = document.createElementNS(svgNS, "svg");
            svg.classList.add("tulip-svg");
            
            const randomScale = 0.7 + Math.random() * 0.5;
            const randomLeft = 5 + (90 / flowerCount) * i + (Math.random() * 6 - 3);
            const randomDelay = Math.random() * 2;
            
            svg.style.left = `${randomLeft}%`;
            svg.style.transform = `scale(${randomScale})`;
            svg.style.transitionDelay = `${randomDelay}s`;

            // Evento click en tulipán
            svg.addEventListener('click', (e) => this.showTulipPhrase(e, svg));

            // Gradiente único para cada tulipán
            const defs = document.createElementNS(svgNS, "defs");
            const gradient = document.createElementNS(svgNS, "linearGradient");
            gradient.id = `grad${i}`;
            gradient.setAttribute("x1", "0%");
            gradient.setAttribute("y1", "100%");
            gradient.setAttribute("x2", "100%");
            gradient.setAttribute("y2", "0%");
            
            const tulipColor = colorPalette[Math.floor(Math.random() * colorPalette.length)];

            const stop1 = document.createElementNS(svgNS, "stop");
            stop1.setAttribute("offset", "0%"); 
            stop1.setAttribute("style", `stop-color:${tulipColor.c2};stop-opacity:1`);
            
            const stop2 = document.createElementNS(svgNS, "stop");
            stop2.setAttribute("offset", "100%"); 
            stop2.setAttribute("style", `stop-color:${tulipColor.c1};stop-opacity:1`);
            
            gradient.appendChild(stop1);
            gradient.appendChild(stop2);
            defs.appendChild(gradient);
            svg.appendChild(defs);

            // Tallo
            const stem = document.createElementNS(svgNS, "path");
            stem.setAttribute("d", "M48 180 C48 120 52 120 52 60");
            stem.setAttribute("stroke", "#1a4d35");
            stem.setAttribute("stroke-width", "3");
            stem.setAttribute("fill", "none");
            svg.appendChild(stem);

            // Hojas
            const leafL = document.createElementNS(svgNS, "path");
            leafL.setAttribute("d", "M50 160 Q10 120 10 80 Q50 100 50 160");
            leafL.setAttribute("fill", "#2d6a4f");
            svg.appendChild(leafL);
            
            const leafR = document.createElementNS(svgNS, "path");
            leafR.setAttribute("d", "M50 160 Q90 120 90 80 Q50 100 50 160");
            leafR.setAttribute("fill", "#2d6a4f");
            svg.appendChild(leafR);

            // Cabeza del tulipán
            const headGroup = document.createElementNS(svgNS, "g");
            
            const petalL = document.createElementNS(svgNS, "path");
            petalL.setAttribute("d", "M50 80 C20 70 0 40 20 10 C30 30 40 60 50 80");
            petalL.setAttribute("fill", `url(#grad${i})`);
            petalL.setAttribute("opacity", "0.9");
            petalL.setAttribute("transform", "translate(-2,0)");

            const petalR = document.createElementNS(svgNS, "path");
            petalR.setAttribute("d", "M50 80 C80 70 100 40 80 10 C70 30 60 60 50 80");
            petalR.setAttribute("fill", `url(#grad${i})`);
            petalR.setAttribute("opacity", "0.9");
            petalR.setAttribute("transform", "translate(2,0)");

            const petalC = document.createElementNS(svgNS, "path");
            petalC.setAttribute("d", "M50 0 C30 20 20 50 50 80 C80 50 70 20 50 0");
            petalC.setAttribute("fill", `url(#grad${i})`);
            
            headGroup.appendChild(petalL);
            headGroup.appendChild(petalR);
            headGroup.appendChild(petalC);
            svg.appendChild(headGroup);

            container.appendChild(svg);
            
            setTimeout(() => {
                svg.classList.add('grow');
            }, 50);
        }
    },

    showTulipPhrase(e, tulip) {
        const phrase = CONFIG.tulipPhrases[Math.floor(Math.random() * CONFIG.tulipPhrases.length)];
        const rect = tulip.getBoundingClientRect();
        
        this.tulipPhraseElement.textContent = phrase;
        this.tulipPhraseElement.style.left = rect.left + rect.width / 2 + 'px';
        this.tulipPhraseElement.style.top = rect.top - 40 + 'px';
        this.tulipPhraseElement.classList.add('show');
        
        // Ocultar después de 3 segundos
        setTimeout(() => {
            this.tulipPhraseElement.classList.remove('show');
        }, 3000);
    },

    startFloatingPhrases() {
        const container = document.getElementById('floating-phrases-container');
        
        const createPhrase = () => {
            if (!this.gardenScreen.classList.contains('visible')) return;
            
            const phrase = document.createElement('div');
            phrase.className = 'floating-phrase';
            phrase.textContent = CONFIG.floatingPhrases[Math.floor(Math.random() * CONFIG.floatingPhrases.length)];
            
            // Posición aleatoria
            phrase.style.left = Math.random() * 80 + 10 + '%';
            phrase.style.top = Math.random() * 60 + 20 + '%';
            
            container.appendChild(phrase);
            
            // Remover después de la animación
            setTimeout(() => {
                phrase.remove();
            }, 8000);
        };
        
        // Crear primera frase
        setTimeout(createPhrase, 2000);
        
        // Crear frases periódicamente
        this.phraseInterval = setInterval(createPhrase, CONFIG.phraseInterval);
    },

    createButterflies() {
        const container = document.getElementById('butterflies-container');
        const butterflies = ['🦋', '🦋', '🦋', '🦋', '🦋', '❤️'];
        
        for (let i = 0; i < CONFIG.butterflyCount; i++) {
            const butterfly = document.createElement('div');
            butterfly.className = 'butterfly';
            butterfly.textContent = butterflies[i % butterflies.length];
            
            // Posición inicial aleatoria
            butterfly.style.left = Math.random() * 80 + 10 + '%';
            butterfly.style.top = Math.random() * 50 + 20 + '%';
            butterfly.style.animationDelay = Math.random() * 5 + 's';
            butterfly.style.animationDuration = (12 + Math.random() * 6) + 's';
            
            container.appendChild(butterfly);
        }
    },

    createFireflies() {
        const container = document.getElementById('fireflies-container');
        
        for (let i = 0; i < CONFIG.fireflyCount; i++) {
            const firefly = document.createElement('div');
            firefly.className = 'firefly';
            
            // Movimiento aleatorio
            const tx = (Math.random() - 0.5) * 400;
            const ty = (Math.random() - 0.5) * 400;
            firefly.style.setProperty('--tx', tx + 'px');
            firefly.style.setProperty('--ty', ty + 'px');
            
            // Posición inicial
            firefly.style.left = Math.random() * 100 + '%';
            firefly.style.top = Math.random() * 100 + '%';
            firefly.style.animationDelay = Math.random() * 8 + 's';
            firefly.style.animationDuration = (6 + Math.random() * 4) + 's';
            
            container.appendChild(firefly);
        }
    },

    typeMessage() {
        const text = CONFIG.message;
        this.typeBox.innerHTML = "";
        
        const typing = () => {
            if (this.typingI < text.length) {
                const char = text.charAt(this.typingI);
                this.typeBox.innerHTML += char === '\n' ? '<br>' : char;
                this.typingI++;
                setTimeout(typing, CONFIG.typeSpeed);
            } else {
                document.querySelector('.heart').classList.add('visible');
                this.resetBtn.classList.add('visible');
            }
        }
        typing();
    },

    startPetalRain() {
        const container = document.getElementById('petals-container');
        const petalColors = [
            '#ff4d4d', '#ff99cc', '#c2e9fb', '#ffff66', 
            '#ff8533', '#cc99ff', '#ffb3e6', '#ffffff'
        ];

        setInterval(() => {
            if(!this.gardenScreen.classList.contains('visible')) return;

            const petal = document.createElement('div');
            petal.classList.add('petal');
            
            const left = Math.random() * 100;
            const size = Math.random() * 10 + 3;
            const duration = Math.random() * 5 + 4;
            const randomColor = petalColors[Math.floor(Math.random() * petalColors.length)];
            
            petal.style.left = left + '%';
            petal.style.width = size + 'px';
            petal.style.height = size + 'px';
            petal.style.animationDuration = duration + 's';
            petal.style.background = randomColor;
            petal.style.opacity = Math.random() * 0.4 + 0.3;
            
            container.appendChild(petal);
            
            setTimeout(() => {
                petal.remove();
            }, duration * 1000);
        }, CONFIG.petalInterval);
    }
};

/* --- Sistema de Estrellas de Fondo --- */
const particles = {
    canvas: document.getElementById('particle-canvas'),
    ctx: null,
    width: 0,
    height: 0,
    list: [],

    init() {
        this.ctx = this.canvas.getContext('2d');
        this.resize();
        window.addEventListener('resize', () => this.resize());
        
        // Crear partículas
        for (let i = 0; i < 60; i++) {
            this.list.push(new Particle(this.width, this.height));
        }
        
        this.animate();
    },

    resize() {
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
    },

    animate() {
        this.ctx.clearRect(0, 0, this.width, this.height);
        this.list.forEach(p => {
            p.update();
            p.draw(this.ctx);
        });
        requestAnimationFrame(() => this.animate());
    }
};

class Particle {
    constructor(w, h) {
        this.w = w;
        this.h = h;
        this.reset();
    }

    reset() {
        this.x = Math.random() * this.w;
        this.y = Math.random() * this.h;
        this.size = Math.random() * 2;
        this.speedY = Math.random() * 0.3 + 0.1;
        this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
        this.y -= this.speedY;
        if (this.y < 0) this.reset();
    }

    draw(ctx) {
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Inicializar cuando cargue la página
window.onload = () => app.init();