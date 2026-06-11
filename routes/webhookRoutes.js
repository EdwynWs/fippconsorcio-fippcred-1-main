import express from 'express';
import WebhookController from '../controllers/webhookController.js';


const router = express.Router();

const controladroa = new WebhookController();

//rota que vai ser chamada pelo abacatePay

router.post("/pagamento", (req, res) => {
    //#swagger.tags = ['webhook']
    //#swagger.summary = 'Recebe uma requisição  do AbacatePay'
    controladroa.receberPagamento(req, res);
})

export default router;