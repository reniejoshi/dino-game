const updateInterval = setInterval(update, 100);

const gameBoard = {
    gameBoardDiv: document.createElement('div'),

    canvas: document.createElement("canvas"),

    scoreP: document.createElement('p'),

    score: 0,

    gravity: 5,

    start: function() {
        this.canvas.width = 800;
        this.canvas.height = 400;
        this.context = this.canvas.getContext("2d");
        this.context.fillStyle = "#ADD8E6"; 
        this.context.fillRect(0, 0, this.canvas.width, this.canvas.height);

        dino.draw();
        this.createObstacle();
        document.addEventListener('keydown', handleKeyPress);

        this.displayScore();

        this.gameBoardDiv.append(this.canvas, this.scoreP);
        document.body.append(this.gameBoardDiv);
    },

    draw: function() {
        this.context.fillStyle = "#ADD8E6";
        this.context.fillRect(0, 0, this.canvas.width, this.canvas.height);
    },

    clear: function() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    },

    updateScore: function() {
        this.score++;
    },

    displayScore: function() {
        this.scoreP.textContent = this.score;
    },

    obstacles: [],

    createObstacle: function() {
        this.obstacles.push(new Component(20, 50, "gray", 780, 350));
    }
};

class Component {
    constructor(width, height, color, x, y) {
        this.width = width;
        this.height = height;
        this.x = x;
        this.y = y;
        this.color = color;
    }

    get context() {
        return gameBoard.context;
    }

    draw() {
        this.context.fillStyle = this.color;
        this.context.fillRect(this.x, this.y, this.width, this.height);
    }

    move() {
        this.x -= 10;
    }
}

const dino = {
    gamePiece: new Component(30, 30, "green", 0, 370),

    draw: function() {
        this.gamePiece.draw();
    },

    fall: function() {
        this.gamePiece.y += gameBoard.gravity;
    },

    jumpHeight: 100,

    jump: function() {
        this.gamePiece.y = clamp(this.gamePiece.y - this.jumpHeight, gameBoard.canvas.height - this.gamePiece.height - this.jumpHeight, gameBoard.canvas.height);
    },

    updateGravity: function() {
        gameBoard.gravity = this.isJumping() ? 5 : 0;
    },

    checkCrashWith: function(obstacle) {
        this.left = this.gamePiece.x;
        this.right = this.left + this.gamePiece.width;
        this.top = this.gamePiece.y;
        this.bottom = this.top + this.gamePiece.height;

        obstacle.left = obstacle.x;
        obstacle.right = obstacle.left + obstacle.width;
        obstacle.top = obstacle.y;
        obstacle.bottom = obstacle.top + obstacle.height;

        if (this.right >= obstacle.left && this.bottom >= obstacle.top) {
            console.log(`Dino top: ${this.top}, Dino bottom: ${this.bottom}, Dino left: ${this.left}, Dino right: ${this.right}`);
            console.log(`Obstacle top: ${obstacle.top}, Obstacle bottom: ${obstacle.bottom}, Obstacle left: ${obstacle.left}, Obstacle right: ${obstacle.right}`);
            console.log("Dino crashed into obstacle!");
            clearInterval(updateInterval);
        }
    },

    isJumping() {
        const ground = gameBoard.canvas.height - this.gamePiece.height;

        return !(this.gamePiece.y == ground);
    }
};

function handleKeyPress(e) {
    if (e.key == ' ' && !dino.isJumping()) {
        dino.jump();
    }
}

function clamp(number, min, max){
    return Math.min(Math.max(number, min), max);
}

function generateRandomDelay(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
}

let isTimerScheduled = false;

function update() {
    gameBoard.clear();
    gameBoard.draw();
    gameBoard.updateScore();
    gameBoard.displayScore();
    dino.updateGravity();
    dino.fall();
    dino.draw();

    if (gameBoard.obstacles.length != 0) {
        gameBoard.obstacles.forEach(obstacle => {
            obstacle.move();
            obstacle.draw();

            if (obstacle.x < 0) {
                gameBoard.obstacles.shift();
            }

            if (gameBoard.obstacles.length != 0) {
                dino.checkCrashWith(obstacle);
            }
        });
    }

    if (!isTimerScheduled) {
        isTimerScheduled = true;

        const delay = generateRandomDelay(2000, 5000);
        setTimeout(() => {
            gameBoard.createObstacle();
            isTimerScheduled = false;
        }, delay);
    }
}

gameBoard.start();