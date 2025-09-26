import TTTModell from "./Model/TTTModel.js";
import TTTController from "./Controller/TTTController.js";
import TTTView from "./View/TTTView.js";

const modell = new TTTModell();
const view = new TTTView(modell);
const controller = new TTTController(modell, view);

document.getElementById("startGame").addEventListener("click", () => {
    const player1Name = document.getElementById("player1").value || "Játékos 1";
    const player2Name = document.getElementById("player2").value || "Játékos 2";
    controller.startGame(player1Name, player2Name);
});

document.getElementById("resetGame").addEventListener("click", () => {
    controller.resetGame();
});
