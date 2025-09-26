
export default class TTTElemView {
    constructor(index, controller) {
        this.index = index;
        this.controller = controller;
        this.elem = document.createElement("div");
        this.elem.classList.add("ttt-cell");
        this.elem.addEventListener("click", () => {
            this.controller.kattintasEsemeny(this.index);
        });
    }

    getElement() {
        return this.elem;
    }

    megjelenit(jel) {
        this.elem.textContent = jel;
    }
}
