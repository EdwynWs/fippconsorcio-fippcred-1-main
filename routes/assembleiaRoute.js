import express from 'express';
import AssembleiaController from '../controllers/assembleiaController.js';
import auth from "../middlewares/auth.js";

const router = express.Router();
let controladora = new AssembleiaController();

router.get("/consorcio/:con_id", auth, (req, res) => {
    /* #swagger.security = [{
        "jwt": []
    }] */
    //#swagger.tags = ['Assembleia']
    //#swagger.summary = 'Rota para listar'
    controladora.listarPorConsorcio(req, res);
})

router.get("/:ass_id/pode-realizar", auth, (req, res) => {
    /* #swagger.security = [{
        "jwt": []
    }] */
    //#swagger.tags = ['Assembleia']
    //#swagger.summary = 'Rota para verificar se ainda tem assembleia disponivel'
    controladora.podeRealizarAssembleia(req, res);
})

router.post("/:ass_id/realizar", auth, (req, res) => {
    /* #swagger.security = [{
        "jwt": []
    }] */
    //#swagger.tags = ['Assembleia']
    //#swagger.summary = 'realizar o sorteio da assembleia'
    controladora.realizarAssembleia(req, res);
})

export default router;
