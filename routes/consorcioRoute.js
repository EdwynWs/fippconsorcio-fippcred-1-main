import express from 'express';
import ConsorcioController from '../controllers/consorcioController.js';
import auth from '../middlewares/auth.js'
import multer from "multer";

const storage = multer.memoryStorage();

const upload = multer({
    storage
});

const router = express.Router();

const controladora = new ConsorcioController();

router.post("/",auth,upload.array("imagens"), (req, res) => {
        /* #swagger.security = [{
        "jwt": []
    }] */
        //#swagger.tags = ['Consorcios']
        //#swagger.summary = Cria um novo consorcio
        controladora.criarConsorcio(req, res);
})

router.get("/", auth, (req, res) => {
    /* #swagger.security = [{
        "jwt": []
    }] */
    //#swagger.tags = ['Consorcios']
    //#swagger.summary = ['Lista todos os consorcios']
    controladora.listarConsorcios(req, res);
})

router.get("/disponiveis",auth,(req,res)=>{
     /* #swagger.security = [{
        "jwt": []
    }] */
    //#swagger.tags = ['Consorcios']
    //#swagger.summary = ['Lista disponivei']   
        controladora.listarDisponiveis(req,res);
})

router.get("/meus",auth,(req,res)=>{
    /* #swagger.security = [{
        "jwt": []
    }] */
    //#swagger.tags = ['Consorcios']
    //#swagger.summary = ['Lista meus']
        controladora.listarMeus(req,res);
    })

export default router;