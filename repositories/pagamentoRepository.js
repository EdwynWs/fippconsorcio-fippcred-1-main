import Database from "../db/database.js";
import Repository from "./repository.js";

export default class PagamentoRepository  extends Repository{

    constructor(){
        super()
    }

    
    async criar({cot_id, ass_id, pag_valor, pag_status,}){
        let sql = "INSERT INTO tb_pagamento (cot_id, ass_id, pag_valor, pag_status, pag_datageracao) VALUES (?, ?, ?, ?, NOW())";

        let valores = [cot_id, ass_id, pag_valor, pag_status];

        let resultado = await this.banco.ExecutaComandoLastInserted(sql, valores);

        return resultado;
    }


    async atualizarGatewayId(pagamentoId, gatewayId) {

    let sql = `
        UPDATE tb_pagamento
        SET pag_gateway_id = ?
        WHERE pag_id = ?
    `;

    return await this.banco.ExecutaComandoNonQuery(sql, [
        gatewayId,
        pagamentoId
    ]);
}


    async buscarPorGatewayId(gatewayId){

        let sql = `
            SELECT p.*, c.con_id
            FROM tb_pagamento p
            INNER JOIN tb_cota c ON c.cot_id = p.cot_id
            WHERE p.pag_gateway_id = ?
        `;

        let resultado = await this.banco.ExecutaComando(sql, [gatewayId]);

        return resultado.length > 0 ? resultado[0] : null;
    }

    async marcarComoPago(pagId){

        let sql = `
            UPDATE tb_pagamento
            SET 
                pag_status = 'CONFIRMADO',
                pag_datapagamento = NOW()
            WHERE pag_id = ?
        `;

        return await this.banco.ExecutaComandoNonQuery(sql, [pagId]);
    }

    // funcao para buscar um pagamento pela cota
    async listarPorCota(cotId){
        let sql = "select * from tb_pagamento WHERE cot_id = ?";

        let valores = [cotId];

        let resultado = await this.banco.ExecutaComando(sql, valores);

        return resultado;
    }

    //validar se ja existe pagamento na mesma assembleia
    async existePagamento(cot_id, ass_id){
        let sql = "SELECT * FROM tb_pagamento WHERE cot_id = ? AND ass_id =? ";

        let valores = [cot_id, ass_id];

        let resultado = await this.banco.ExecutaComando(sql, valores);

        return resultado.length > 0;
    }

    async contarPagamentosConfirmados(ass_id){

    let sql = `
        SELECT COUNT(*) as total
        FROM tb_pagamento
        WHERE ass_id = ?
        AND pag_status = "CONFIRMADO"
    `;

    let valores = [ass_id]
    let resultado = await this.banco.ExecutaComando(sql, valores);

    return resultado[0].total;
}

async contarCotasPorConsorcio(con_id){

    let sql = `
        SELECT COUNT(*) as total
        FROM tb_cota
        WHERE con_id = ?
    `;

    let valores = [con_id];

    let resultado = await this.banco.ExecutaComando(sql, valores);

    return resultado[0].total;
}

async buscarPagamentoAberto(cot_id, ass_id){

    let sql = `
        SELECT *
        FROM tb_pagamento
        WHERE cot_id = ?
        AND ass_id = ?
        AND (
            pag_status = 'PENDENTE'
            OR pag_status = 'CONFIRMADO'
        )
        LIMIT 1
    `;

    let valores = [cot_id, ass_id];

    let rows = await this.banco.ExecutaComando(sql, valores);

    if(rows.length > 0){
        return rows[0];
    }

    return null;
}

async status(req, res) {

    try {

        const { gatewayId } = req.params;

        /*
            SIMULAÇÃO
        */

        return res.json({
            status: "PENDENTE"
        });

    }
    catch (error) {
        return res.status(500).json({
            erro: true
        });

    }

}
}

//criei uma coluna nova no banco de dados chamada pag_gateway_Id ela recebe o id da transação 
//do abacatePay ela compara com o pag_id e tras o pag_status e o pag_valor

//Buscar e marcar como pago é para usar na transação do Webhook