document.addEventListener('DOMContentLoaded', () => {
    // --- Lógica del Login ---
    const loginForm = document.getElementById('loginForm');
    const loginContainer = document.getElementById('loginContainer');
    const mainContent = document.getElementById('mainContent');
    const message = document.getElementById('message');
    const userNameDisplay = document.getElementById('userNameDisplay');
    const logoutBtn = document.getElementById('logoutBtn');
    const blurOverlay = document.getElementById('blurOverlay');
    const cancelBtn = document.getElementById('cancelBtn');

    // Credenciales predefinidas
    const predefinedUsername = 'admin';
    const predefinedPassword = 'carolina';

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;

            message.textContent = '';
            message.classList.remove('success', 'error');

            if (username === predefinedUsername && password === predefinedPassword) {
                message.textContent = '¡Inicio de sesión exitoso! 🎉';
                message.classList.add('success');

                userNameDisplay.textContent = username;

                setTimeout(() => {
                    loginContainer.classList.add('hidden');
                    mainContent.classList.remove('hidden');
                    iniciarSistema();
                }, 1000);
            } else {
                message.textContent = '❌ Usuario o contraseña incorrectos.';
                message.classList.add('error');
            }
        });
    }

    // --- Lógica de Cierre de Sesión ---
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            mainContent.classList.add('hidden');
            loginContainer.classList.remove('hidden');
            loginForm.reset();
            message.textContent = '';
            message.classList.remove('success', 'error');
            userNameDisplay.textContent = '';
        });
    }

    // --- Lógica del Sistema de Tickets ---
    function iniciarSistema() {
        const relojElement = document.getElementById('reloj');
        const btnGenerar = document.getElementById('btnGenerar');
        const btnImprimir = document.getElementById('btnImprimir');
        const vistaPrevia = document.getElementById('vistaPrevia');
        const printHeader = document.getElementById('print-header');

        function actualizarReloj() {
            const ahora = new Date();
            const dia = String(ahora.getDate()).padStart(2, '0');
            const mes = String(ahora.getMonth() + 1).padStart(2, '0');
            const anio = ahora.getFullYear();
            const hora = String(ahora.getHours()).padStart(2, '0');
            const min = String(ahora.getMinutes()).padStart(2, '0');
            const seg = String(ahora.getSeconds()).padStart(2, '0');
            if (relojElement) {
                relojElement.textContent = `${dia}-${mes}-${anio} ${hora}:${min}:${seg}`;
            }
        }
        setInterval(actualizarReloj, 1000);
        actualizarReloj();

        function formatearFecha(fecha) {
            const dia = String(fecha.getDate()).padStart(2, '0');
            const mes = String(fecha.getMonth() + 1).padStart(2, '0');
            const anio = fecha.getFullYear();
            const hora = String(fecha.getHours()).padStart(2, '0');
            const min = String(fecha.getMinutes()).padStart(2, '0');
            const seg = String(fecha.getSeconds()).padStart(2, '0');
            return `${dia}-${mes}-${anio} ${hora}:${min}:${seg}`;
        }

        function generarCodigo() {
            const ahora = new Date();
            const dia = String(ahora.getDate()).padStart(2, '0');
            const mes = String(ahora.getMonth() + 1).padStart(2, '0');
            const hora = String(ahora.getHours()).padStart(2, '0');
            const min = String(ahora.getMinutes()).padStart(2, '0');
            const seg = String(ahora.getSeconds()).padStart(2, '0');
            return `${dia}${mes}${hora}${min}${seg}P`;
        }

        function generarVale() {
            const ahora = new Date();
            const codigo = generarCodigo();
            const fechaHora = formatearFecha(ahora);

            document.getElementById("horaEntrada").textContent = fechaHora;
            document.getElementById("horaSalida").textContent = fechaHora;
            document.getElementById("codigo").textContent = codigo;

            JsBarcode("#barcode", codigo, {
                format: "CODE128",
                displayValue: false,
                lineColor: "#000",
                width: 2,
                height: 60,
                margin: 0
            });

            // Muestra la vista previa del ticket y el desenfoque
            blurOverlay.style.display = 'block';
            btnGenerar.style.display = "none";
            vistaPrevia.classList.remove('hidden');
        }

        function cerrarVistaPrevia() {
            blurOverlay.style.display = 'none';
            btnGenerar.style.display = "block";
            vistaPrevia.classList.add('hidden');
        }

        function imprimirVale() {
            // Muestra el encabezado de impresión justo antes de imprimir
            printHeader.classList.remove('hidden');
            window.print();
            // Oculta el encabezado de impresión de nuevo
            printHeader.classList.add('hidden');
            setTimeout(cerrarVistaPrevia, 100);
        }

        if (btnGenerar) {
            btnGenerar.addEventListener('click', generarVale);
        }
        if (btnImprimir) {
            btnImprimir.addEventListener('click', imprimirVale);
        }
        if (cancelBtn) {
            cancelBtn.addEventListener('click', cerrarVistaPrevia);
        }
    }
});

// --- Lógica de Partículas de Fondo ---
document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    const numParticles = 100;

    const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            this.color = 'rgba(255, 255, 255, 0.8)';
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
            if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
    }

    const init = () => {
        particlesArray = [];
        for (let i = 0; i < numParticles; i++) {
            particlesArray.push(new Particle());
        }
    };

    const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();

            for (let j = i; j < particlesArray.length; j++) {
                const dx = particlesArray[i].x - particlesArray[j].x;
                const dy = particlesArray[i].y - particlesArray[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 100) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(255, 255, 255, ${0.5 - distance / 100})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                    ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    };

    init();
    animate();
});
