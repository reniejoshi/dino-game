const gameBoard = {
    canvas: document.createElement("canvas"),
    start: function() {
        this.canvas.width = 800;
        this.canvas.height = 400;
        this.context = this.canvas.getContext("2d");
        this.context.fillStyle = "#ADD8E6"; 
        this.context.fillRect(0, 0, this.canvas.width, this.canvas.height);
        document.body.append(this.canvas);
    },
    draw: function() {
        this.context.fillStyle = "#ADD8E6";
        this.context.fillRect(0, 0, this.canvas.width, this.canvas.height);
    },
    clear: function() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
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
}

const dino = {
    gamePiece: new Component(30, 30, "green", 0, 370),
    draw: function() {
        this.gamePiece.draw();
    },
    move: function() {
        this.gamePiece.x += 10;
    },
    jump: function() {
        this.gamePiece.y -= 60;
    }
};

const obstacle = {
    component: new Component(20, 50, "gray", 780, 350),
    draw: function() {
        this.component.draw();
    },
    move: function() {
        this.component.x -= 10;
    }
}

function handleKeyPress(e) {
    if (e.key == ' ') {
        dino.jump();
    }
}

function update() {
    gameBoard.clear();
    gameBoard.draw();
    dino.draw();
    obstacle.move();
    obstacle.draw();
}

gameBoard.start();
dino.draw();

document.addEventListener('keydown', handleKeyPress);
setInterval(update, 100);