import NotasModel from "./models/NotasModel.js";
import NotasView from "./views/NotasView.js"
import NotasController from "./controllers/NotasController.js"

const app = () => {
    const model = new NotasModel();
    const view = new NotasView();
    new NotasController(model, view);
};

app();