import Repository from "./repository.js";


export default class MovimentacaoAdministradorRepository extends Repository{

    constructor(){
        super();
    }

    async registrar(entidade){
    let sql = `INSERT INTO tb_movimentacaoadministrador (usu_id, con_id, pag_id, mva_tipo, mva_valor, mva_data) VALUES (?, ?, ?, ?, ?, NOW())`;

    let valores = [
        typeof entidade.usuId === "object"
            ? entidade.usuId.id
            : entidade.usuId,
        
        typeof entidade.conId === "object"
            ? entidade.conId.id
            : entidade.conId,
        
        typeof entidade.pagId === "object"
            ? entidade.pagId.id
            : entidade.pagId,
        
        entidade.movTipo,
        entidade.movValor
    ];

    return await this.banco.ExecutaComandoNonQuery(sql, valores);
}
}