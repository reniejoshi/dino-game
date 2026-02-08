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

gameBoard.start();