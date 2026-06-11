import Repository from "./repository.js";


export default class SaldoAdministradorRepositoy extends Repository{

    constructor(){
        super();
    }

    async buscarPorUsuario(usuarioId){
        let sql = "SELECT * FROM tb_saldoadministrador WHERE usu_id = ?";

        let valores = [usuarioId];

        let resultado = await this.banco.ExecutaComando(sql, valores);

        if(resultado.length > 0){
                return resultado[0];
         }
            
        return null;
    }

        async criarSaldoInicial(usuarioId){

        let sql = `INSERT INTO tb_saldoadministrador (usu_id, sad_valor, sad_dataatualizacao) VALUES (?, ?, NOW())`;

        let valores = [ usuarioId, 0];

        await this.banco.ExecutaComando(sql, valores);

        return true;
    }


    async creditar(adminId, valor){
        //Quando gerar o pagamento, creditar na tabela saldo de administrador

       let sql = `UPDATE tb_saldoadministrador SET sad_valor = sad_valor + ?, sad_dataatualizacao = NOW()WHERE usu_id = ?`;
        let valores = [valor, adminId];

        let resultado = await this.banco.ExecutaComandoNonQuery(sql, valores);

        return resultado;
    }
}

