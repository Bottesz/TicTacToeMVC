export default class TTTModell {
    constructor() {
        this.lista = ["_", "_", "_", "_", "_", "_", "_", "_", "_"];
        this.allapot = 1;
        this.vege = "nincs";
    }

    getLista() {
        return this.lista;
    }

    getAllapot() {
        return this.allapot === 1 ? "X" : "O";
    }

    getVegevane() {
        return this.vege;
    }

    setAllapot(index) {
        if (this.vege !== "nincs") return;

        if (this.lista[index] === "_") {
            this.lista[index] = this.getAllapot();
            this.allapot = this.allapot === 1 ? 0 : 1;
        }

        this.ellenorzes();
    }

    ellenorzes() {
        const nyeroMintak = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];

        for (let i = 0; i < nyeroMintak.length; i++) {
            let [a, b, c] = nyeroMintak[i];

            if (this.lista[a] !== "_" && this.lista[a] === this.lista[b] && this.lista[b] === this.lista[c]) {
                this.vege = `${this.lista[a]} nyert`;
                return;
            }
        }

        if (!this.lista.includes("_")) {
            this.vege = "Döntetlen";
        }
    }

    reset() {
        this.lista = ["_", "_", "_", "_", "_", "_", "_", "_", "_"];
        this.allapot = 1;
        this.vege = "nincs";
    }
}
