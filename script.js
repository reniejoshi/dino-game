const gameBoard = {
    canvas: document.createElement("canvas"),
    start: function() {
        this.canvas.width = 500;
        this.canvas.height = 500;
        this.context = this.canvas.getContext("2d");
        this.context.fillStyle = "#ADD8E6"; 
        this.context.fillRect(0, 0, this.canvas.width, this.canvas.height);
        document.body.append(this.canvas);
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
    gamePiece: new Component(30, 30, "green", 0, 470),
    drawDino: function() {
        this.gamePiece.draw();
    }
};

gameBoard.start();
dino.drawDino();