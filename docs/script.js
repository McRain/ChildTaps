document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('game-canvas');
    const ctx = canvas.getContext('2d');
    const gameContainer = document.getElementById('game-container');

    
    // Опции игры
    const BALL_COUNT = 5;
    const BALL_SPEED = 2;
    const BALL_MIN_RADIUS = 30;
    const BALL_MAX_RADIUS = 50;

    let balls = [];
    let animationId;
    let isFullscreen = false;

    // Настройки canvas для планшета
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Цвета для шариков
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE'];

    // Класс шарика
    class Ball {
        constructor() {
            this.radius = Math.random() * (BALL_MAX_RADIUS - BALL_MIN_RADIUS) + BALL_MIN_RADIUS; // Радиус от BALL_MIN_RADIUS до BALL_MAX_RADIUS
            this.x = Math.random() * (canvas.width - this.radius * 2) + this.radius;
            this.y = Math.random() * (canvas.height - this.radius * 2) + this.radius;
            this.dx = (Math.random() - 0.5) * BALL_SPEED; // Скорость по x
            this.dy = (Math.random() - 0.5) * BALL_SPEED; // Скорость по y
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
            ctx.strokeStyle = '#333';
            ctx.stroke();
            ctx.closePath();
        }

        update() {
            this.x += this.dx;
            this.y += this.dy;

            // Отскок от стен
            if (this.x - this.radius < 0 || this.x + this.radius > canvas.width) {
                this.dx = -this.dx;
            }
            if (this.y - this.radius < 0 || this.y + this.radius > canvas.height) {
                this.dy = -this.dy;
            }
        }

        isClicked(mouseX, mouseY) {
            const dist = Math.sqrt((mouseX - this.x) ** 2 + (mouseY - this.y) ** 2);
            return dist < this.radius;
        }
    }

    // Создание шариков
    function createBalls() {
        balls = [];
        for (let i = 0; i < BALL_COUNT; i++) {
            balls.push(new Ball());
        }
    }

    // Анимация
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        balls.forEach(ball => {
            ball.update();
            ball.draw();
        });
        animationId = requestAnimationFrame(animate);
    }

    // Обработка клика
    canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        for (let i = balls.length - 1; i >= 0; i--) {
            if (balls[i].isClicked(mouseX, mouseY)) {
                balls.splice(i, 1); // Удалить шарик
                balls.push(new Ball()); // Добавить новый
                break;
            }
        }
    });

    // Двойной клик для полноэкранного режима
    let clickCount = 0;
    canvas.addEventListener('dblclick', () => {
        if (!isFullscreen) {
            if (document.documentElement.requestFullscreen) {
                document.documentElement.requestFullscreen();
            }
            gameContainer.classList.add('fullscreen');
            isFullscreen = true;
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
            gameContainer.classList.remove('fullscreen');
            isFullscreen = false;
        }
    });

    // Запуск игры
    function startGame() {
        createBalls();
        if (animationId) {
            cancelAnimationFrame(animationId);
        }
        animate();
    }

    // Инициализация
    startGame();
});