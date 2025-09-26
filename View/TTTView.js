import TTTElemView from "./TTTElemView.js";

export default class TTTView {
    constructor(modell) {
        this.modell = modell;
        this.controller = null;
        this.cells = [];
        this.boardDiv = document.querySelector(".jatekter");
        this.statusDiv = document.createElement("div");
        this.statusDiv.classList.add("status");
        this.boardDiv.appendChild(this.statusDiv);
        this.init();
    }

    init() {
        this.boardDiv.innerHTML = "";
        for (let i = 0; i < 9; i++) {
            const cellView = new TTTElemView(i, this.controller);
            this.cells.push(cellView);
            this.boardDiv.appendChild(cellView.getElement());
        }
        this.render();
    }

    render() {
        const board = this.modell.getBoard();
        for (let i = 0; i < 9; i++) {
            this.cells[i].render(board[i]);
        }

        const winner = this.modell.getWinner();
        if (winner) {
            if (winner === "Draw") {
                this.statusDiv.textContent = "Döntetlen!";
            } else {
                this.statusDiv.textContent = `${this.playerNames[this.players.indexOf(winner)]} nyert!`;
            }
        } else {
            this.statusDiv.textContent = `${this.playerNames[this.players.indexOf(this.players[this.currentPlayerIndex])]} következik`;
        }
    }

    setController(controller) {
        this.controller = controller;
    }
}
