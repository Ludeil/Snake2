const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const box = 15;
let snake = [{x: 10*box, y: 10*box}];
let food = {x: Math.floor(Math.random()*20)*box, y: Math.floor(Math.random()*20)*box};
let score = 0;
let dir = null;
let gameRunning = true;

// Desktop keyboard controls
document.addEventListener('keydown', function(event){
    if(event.key === 'ArrowUp' && dir !== 'DOWN') dir='UP';
    else if(event.key === 'ArrowDown' && dir !== 'UP') dir='DOWN';
    else if(event.key === 'ArrowLeft' && dir !== 'RIGHT') dir='LEFT';
    else if(event.key === 'ArrowRight' && dir !== 'LEFT') dir='RIGHT';
});

// Crossbar button controls
document.getElementById('up').addEventListener('click', () => { if(dir!=='DOWN') dir='UP'; });
document.getElementById('down').addEventListener('click', () => { if(dir!=='UP') dir='DOWN'; });
document.getElementById('left').addEventListener('click', () => { if(dir!=='RIGHT') dir='LEFT'; });
document.getElementById('right').addEventListener('click', () => { if(dir!=='LEFT') dir='RIGHT'; });

// Collision
function collision(head, array){
    for(let i=0;i<array.length;i++){
        if(head.x === array[i].x && head.y === array[i].y) return true;
    }
    return false;
}

// Game Loop
function draw(){
    if(!gameRunning) return;

    ctx.fillStyle = '#222';
    ctx.fillRect(0,0,canvas.width,canvas.height);

    for(let i=0;i<snake.length;i++){
        ctx.fillStyle = i===0 ? '#4fc3f7' : '#fff';
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
    }

    ctx.fillStyle = '#ff4d6d';
    ctx.fillRect(food.x, food.y, box, box);

    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    if(dir==='LEFT') snakeX -= box;
    if(dir==='RIGHT') snakeX += box;
    if(dir==='UP') snakeY -= box;
    if(dir==='DOWN') snakeY += box;

    if(snakeX === food.x && snakeY === food.y){
        score++;
        document.getElementById('score').innerText = score;
        food = {x: Math.floor(Math.random()*20)*box, y: Math.floor(Math.random()*20)*box};
        if(score===3){
    document.getElementById('secretMessage').style.display = 'block';
    }
    } else {
        snake.pop();
    }

    let newHead = {x: snakeX, y: snakeY};

    if(snakeX <0 || snakeY<0 || snakeX>=canvas.width || snakeY>=canvas.height || collision(newHead,snake)){
        gameOver();
        return;
    }

    snake.unshift(newHead);
}

function gameOver(){
    gameRunning = false;
    document.getElementById('gameOver').style.display = 'block';
}

function restart(){
    snake = [{x: 10*box, y: 10*box}];
    food = {x: Math.floor(Math.random()*20)*box, y: Math.floor(Math.random()*20)*box};
    score = 0;
    dir = null;
    gameRunning = true;
    document.getElementById('score').innerText = score;
    document.getElementById('secretMessage').style.display = 'none';
    document.getElementById('gameOver').style.display = 'none';
}

setInterval(draw,100);
