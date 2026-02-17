export default class NotasController {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        this.view.bindAgregarNota(this.agregarNota);
        this.view.bindBorrarNota(this.borrarNota);

        this.mostrarNotas();
    }

    agregarNota = texto => {
        this.model.agregarNota(texto);
        this.mostrarNotas();
    };

    borrarNota = id => {
        this.model.borrarNota(id);
        this.mostrarNotas();
    };

    mostrarNotas = () => {
        const notas = this.model.obtenerNotas();
        this.view.mostrarNotas(notas);
    };
}