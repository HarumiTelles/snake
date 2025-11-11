
document.addEventListener('DOMContentLoaded', () => {
    const startScreen = document.getElementById('startScreen');
    const startBtn = document.getElementById('startBtn');
    const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
    const scoreDisplay = document.getElementById('score');
    const highScoreDisplay = document.getElementById('highScore');
    const gameOverDisplay = document.getElementById('gameOver');
    const finalScoreDisplay = document.getElementById('finalScore');
    const restartBtn = document.getElementById('restartBtn');
    
    const box = 20;
    let snake = [{x: 9 * box, y: 10 * box}];
    let food = {x: Math.floor(Math.random() * 20) * box, y: Math.floor(Math.random() * 20) * box};
    let direction = null;
    let game;
    let score = 0;
    let highScore = localStorage.getItem('highScore') || 0;
    highScoreDisplay.textContent = highScore;
    
    function drawGame() {
        // Fundo do jogo
        ctx.fillStyle = '#0a3200';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Grade
        ctx.strokeStyle = '#1a4d00';
        ctx.lineWidth = 0.5;
        for (let i = 0; i < canvas.width; i += box) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i, canvas.height);
            ctx.stroke();
            
            ctx.beginPath();
            ctx.moveTo(0, i);
            ctx.lineTo(canvas.width, i);
            ctx.stroke();
        }
        
        // Cobra
        snake.forEach((segment, index) => {
            ctx.fillStyle = index === 0 ? '#1e40af' : '#3b82f6';
            ctx.fillRect(segment.x, segment.y, box, box);
            ctx.strokeStyle = '#93c5fd';
            ctx.strokeRect(segment.x, segment.y, box, box);
        });
        
        // Comida
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.arc(food.x + box/2, food.y + box/2, box/2 - 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#86efac';
        ctx.stroke();
        
        // Pontuação
        scoreDisplay.textContent = score;
    }
    
    function updateGame() {
        const head = {x: snake[0].x, y: snake[0].y};
        
        // Movimento
        if (direction === 'LEFT') head.x -= box;
        if (direction === 'UP') head.y -= box;
        if (direction === 'RIGHT') head.x += box;
        if (direction === 'DOWN') head.y += box;
        
        // Colisão com a parede
        if (head.x < 0 || head.x >= canvas.width || head.y < 0 || head.y >= canvas.height) {
            gameOver();
            return;
        }
        
        // Colisão com o corpo
        for (let i = 1; i < snake.length; i++) {
            if (head.x === snake[i].x && head.y === snake[i].y) {
                gameOver();
                return;
            }
        }
        
        // Comer comida
        if (head.x === food.x && head.y === food.y) {
            score += 10;
            food = {
                x: Math.floor(Math.random() * 20) * box,
                y: Math.floor(Math.random() * 20) * box
            };
        } else {
            snake.pop();
        }
        
        snake.unshift(head);
    }
    
    function gameOver() {
        clearInterval(game);
        gameOverDisplay.classList.remove('hidden');
        finalScoreDisplay.textContent = `Pontuação: ${score}`;
        
        if (score > highScore) {
            highScore = score;
            localStorage.setItem('highScore', highScore);
            highScoreDisplay.textContent = highScore;
        }
    }
    function startGame() {
        startScreen.classList.add('hidden');
        snake = [{x: 9 * box, y: 10 * box}];
direction = null;
        score = 0;
        scoreDisplay.textContent = score;
        food = {x: Math.floor(Math.random() * 20) * box, y: Math.floor(Math.random() * 20) * box};
        gameOverDisplay.classList.add('hidden');
        game = setInterval(() => {
            if (direction) {
                updateGame();
                drawGame();
            }
        }, 150);
    }
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && !direction) {
            startGame();
        }
        
        if (!direction && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
            direction = 'RIGHT'; // Começa a se mover para a direita
        }
if (e.key === 'ArrowLeft' && direction !== 'RIGHT') direction = 'LEFT';
        if (e.key === 'ArrowUp' && direction !== 'DOWN') direction = 'UP';
        if (e.key === 'ArrowRight' && direction !== 'LEFT') direction = 'RIGHT';
        if (e.key === 'ArrowDown' && direction !== 'UP') direction = 'DOWN';
    });
    startBtn.addEventListener('click', startGame);
    restartBtn.addEventListener('click', startGame);
// Desenho inicial
    drawGame();
});