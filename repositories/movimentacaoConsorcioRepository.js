import Repository from "./repository.js";


export default class MovimentacaoConsorcioRepository extends Repository{

    constructor(){
        super();
    }


        async registrar(entidade){

        let sql = `
            INSERT INTO tb_movimentacaoconsorcio
            (con_id, pag_id, ass_id, mov_tipo, mov_valor, mov_data)
            VALUES (?, ?, ?, ?, ?, NOW())
        `;

           let valores = [
        typeof entidade.conId === "object"
            ? entidade.conId.id
            : entidade.conId,
        
        typeof entidade.pagId === "object"
            ? entidade.pagId.id
            : entidade.pagId,
        
        entidade.assId
            ? (
                typeof entidade.assId === "object"
                    ? entidade.assId.id
                    : entidade.assId
            )
            : null,
        
        entidade.movTipo,
        entidade.movValor
    ];

        let resultado = await this.banco.ExecutaComandoLastInserted(sql, valores);

        return resultado;
    }

}