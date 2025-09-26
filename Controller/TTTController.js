export default class TTTController {
    constructor(modell, view) {
        this.modell = modell;
        this.view = view;
        this.view.setController(this);
        this.players = ["X", "O"];
        this.currentPlayerIndex = 0;
        this.playerNames = ["Játékos 1", "Játékos 2"];
    }

    startGame(player1Name, player2Name) {
        this.playerNames = [player1Name, player2Name];
        this.modell.reset();
        this.view.render();
    }

    handleCellClick(index) {
        if (this.modell.getBoard()[index] === "_" && !this.modell.getWinner()) {
            this.modell.makeMove(index, this.players[this.currentPlayerIndex]);
            this.currentPlayerIndex = 1 - this.currentPlayerIndex;
            this.view.render();
        }
    }

    resetGame() {
        this.modell.reset();
        this.view.render();
    }
}
