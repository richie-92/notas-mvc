export default class NotasView {

    crearElemento(tag) {
        return document.createElement(tag);
    }

    constructor() {
        this.app = document.getElementById("app");

        this.titulo = this.crearElemento("h1");
        this.titulo.textContent = "Lista de Notas";
        
        this.form = this.crearElemento("form");
        this.input = this.crearElemento("input");
        this.input.placeholder = "Escribe una nota...";
        this.botonAgregar = this.crearElemento("button");
        this.botonAgregar.textContent = "Agregar";

        this.lista = this.crearElemento("ul");

        this.form.append(this.input, this.botonAgregar);
        this.app.append(this.titulo, this.form, this.lista);
    }

    mostrarNotas(notas) {
        this.lista.innerHTML = "";

        notas.forEach(nota => {
            const li = this.crearElemento("li");
            li.textContent = nota.texto;
            
            const botonBorrar = this.crearElemento("button");
            botonBorrar.textContent = "Borrar";
            botonBorrar.dataset.id = nota.id;

            li.append(" ", botonBorrar);
            this.lista.append(li);
        });
    }

    bindAgregarNota(handler) {
        this.form.addEventListener("submit", e => {
            e.preventDefault();

            if (this.input.value.trim() === "") return;

            handler(this.input.value);
            this.input.value = "";
        });
    }

    bindBorrarNota(handler) {
        this.lista.addEventListener("click", e => {
            if (e.target.tagName === "BUTTON") {
                const id = Number(e.target.dataset.id);
                handler(id);
            }
        });
    }
}