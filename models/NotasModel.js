export default class NotasModel {
    constructor() {
        this.notas = [];
    }

    agregarNota(texto) {
        const nuevaNota = {
            id: Date.now(),
            texto
        };

        this.notas.push(nuevaNota);
        return nuevaNota;
    }

    borrarNota(id) {
        this.notas = this.notas.filter(nota => nota.id !== id);
    }

    obtenerNotas() {
        return [...this.notas];
    }
}
