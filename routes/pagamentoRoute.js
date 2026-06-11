import express from 'express';
import PagamentoController from '../controllers/pagamentoController.js';
import auth from '../middlewares/auth.js';

const router = express.Router();
const controladora = new PagamentoController();

router.post("/", auth, (req, res) => {
    /* #swagger.security = [{
        "jwt": []
    }] */
    //#swagger.tags = ['Pagamentos']
    //#swagger.summary = 'Gera um PIX para pagamento'
    controladora.gerarPagamento(req, res);
})

router.get("/:id", auth, (req, res) => {
    /* #swagger.security = [{
        "jwt": []
    }] */
    //#swagger.tags = ['Pagamentos']
    //#swagger.summary = 'Busca um pagamento pela ID da cota fornecida'
    controladora.listarPorCota(req, res);
})

router.get("/status/:gatewayId", auth, (req, res) => {
    /* #swagger.security = [{
        "jwt": []
    }] */
    //#swagger.tags = ['Pagamentos']
    //#swagger.summary = 'Status do Pagamento'
        controladora.status(req, res);
})

export default router;