const board = document.querySelector(".board");
const startButton = document.querySelector(".btn-start");
const modal = document.querySelector(".modal");
const startGame = document.querySelector(".start-game");
const gameOver = document.querySelector(".game-over");
const restartButton = document.querySelector(".btn-restart");
const highScoreElement = document.querySelector("#high-score");
const currentScoreElement = document.querySelector("#current-score");
const timeElement = document.querySelector("#time");

const blockHeight = 50;
const blockWidth = 50;

let highScore = localStorage.getItem("highScore") || 0;
let currentScore = 0;
let time = "00-00";

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols)
};

const blocks = [];
let snake = [{
    x: 1, y: 3
}];

let direction = "down";

let intervalID = null;
let timerIntervalID = null;

for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement("div");
        block.classList.add("block");
        board.appendChild(block);
        blocks[`${row},${col}`] = block;
    }
}

function renderSnake() {
    let head = null;

    blocks[`${food.x},${food.y}`].classList.add("food");

    if (direction === "left") {
        head = {
            x: snake[0].x,
            y: snake[0].y - 1
        }
    } else if (direction === "right") {
        head = {
            x: snake[0].x,
            y: snake[0].y + 1
        }
    } else if (direction === "down") {
        head = {
            x: snake[0].x + 1,
            y: snake[0].y
        }
    } else if (direction === "up") {
        head = {
            x: snake[0].x - 1,
            y: snake[0].y
        }
    }

    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        clearInterval(intervalID);

        modal.style.display = "flex";
        startGame.style.display = "none";
        gameOver.style.display = "flex";

        return;
    }


    // Foood Consume Logic
    if (head.x === food.x && head.y === food.y) {
        blocks[`${food.x},${food.y}`].classList.remove("food");
        food = {
            x: Math.floor(Math.random() * rows),
            y: Math.floor(Math.random() * cols)
        }
        blocks[`${food.x},${food.y}`].classList.add("food");

        snake.unshift(head);

        currentScore += 10;
        currentScoreElement.innerText = currentScore;
        highScoreElement.innerText = highScore;

        if(currentScore > highScore) {
            highScore = currentScore;
            localStorage.setItem("highScore", highScore.toString());
            highScoreElement.innerText = highScore;
        }
    }

    snake.forEach(segment => {
        blocks[`${segment.x},${segment.y}`].classList.remove("fill");
    })

    snake.unshift(head);
    snake.pop();

    snake.forEach(segment => {
        blocks[`${segment.x},${segment.y}`].classList.add("fill");
    })
}

startButton.addEventListener("click", (e) => {
    modal.style.display = "none";
    intervalID = setInterval(() => {
        renderSnake();
    }, 300);
    timerIntervalID = setInterval(() => {
        let [minutes, seconds] = time.split("-").map(Number);
        if(seconds === 59) {
            minutes++;
            seconds = 0;
        } else {
            seconds++;
        }
        time = `${minutes}-${seconds}`;
        timeElement.innerText = time;
    }, 1000);
})

restartButton.addEventListener("click", restartGame);

function restartGame() {

    blocks[`${food.x},${food.y}`].classList.remove("food");
    snake.forEach(segment => {
        blocks[`${segment.x},${segment.y}`].classList.remove("fill");
    })
    currentScore = 0;
    time = "00-00";
    currentScoreElement.innerText = currentScore;
    timeElement.innerText = time;

    modal.style.display = "none";
    direction = "down";
    snake = [{
        x: 1, y: 3
    }];
    food = {
        x: Math.floor(Math.random() * rows),
        y: Math.floor(Math.random() * cols)
    };
    intervalID = setInterval(() => {
        renderSnake();
    }, 300);
}

addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
        direction = "up";
    } else if (e.key === "ArrowDown") {
        direction = "down";
    } else if (e.key === "ArrowLeft") {
        direction = "left";
    } else if (e.key === "ArrowRight") {
        direction = "right";
    }
})
