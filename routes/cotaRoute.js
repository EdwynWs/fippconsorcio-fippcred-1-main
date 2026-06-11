import express from 'express';

import auth from '../middlewares/auth.js';
import CotaController from '../controllers/cotaController.js';

const router = express.Router();

let controladora = new CotaController();

router.post("/", auth, (req, res) => {
    /* #swagger.security = [{
        "jwt": []
    }] */
    //#swagger.tags = ['Cotas']
    //#swagger.summary = ['Vincular cota para um usuario']
    controladora.vincularCota(req, res);
})

router.get("/gestao", auth, (req, res) => {
    /* #swagger.security = [{
        "jwt": []
    }] */
    //swagger.tags = ["Cotas"]
    //#swagger.summary = ['Lista todas as cotas'];
    controladora.listarGestao(req, res);
})

router.get("/minhas", auth,(req, res) => {
     /* #swagger.security = [{
        "jwt": []
    }] */
    //#swagger.tags = ['Consorcios']
    //#swagger.summary = ['Lista cota do determinado usuario']
        controladora.listarMinhas(req, res);
})

router.post("/participar",auth,(req,res)=>{
     /* #swagger.security = [{
        "jwt": []
    }] */
    //#swagger.tags = ['Consorcios']
    //#swagger.summary = ['Participar']
        controladora.participar(req,res);
})

export default router;