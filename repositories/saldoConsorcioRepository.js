import Repository from "./repository.js";
export default class SaldoConsorcioRepositoy extends Repository{

    constructor(){
        super();
    }

    async criarSaldoInicial(consorcioId){

        let sql = "INSERT INTO tb_saldoconsorcio (con_id, sal_valor, sal_dataatualizacao) VALUES (?, ?, NOW())";
        let valores = [consorcioId, 0];

        await this.banco.ExecutaComandoLastInserted(sql, valores);

        return true;
    }

    async obterSaldo(con_id){

        let sql = "SELECT sal_valor FROM tb_saldoconsorcio WHERE con_id = ?";
        let valores = [con_id];

        let rows = await this.banco.ExecutaComando(sql, valores);

        if(rows.length > 0){
            return rows[0].sal_valor;
        }

        return 0;
    }

    async creditar(consorcioId, valor){

        let sql = "UPDATE tb_saldoconsorcio SET sal_valor = sal_valor + ?, sal_dataatualizacao = NOW() WHERE con_id = ?";

        return await this.banco.ExecutaComandoNonQuery(sql, [valor, consorcioId]);
    }

    async debitar(consorcioId, valor){

        let sql = "UPDATE tb_saldoconsorcio SET sal_valor = sal_valor - ?, sal_dataatualizacao = NOW() WHERE con_id = ? AND sal_valor >= ?";

        return await this.banco.ExecutaComandoNonQuery(sql, [valor, consorcioId, valor]);
    }


    
}