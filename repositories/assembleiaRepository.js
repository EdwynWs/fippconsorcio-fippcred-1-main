import AssembleiaEntity from "../entities/assembleiaEntity.js";
import Repository from "./repository.js";

export default class AssembleiaRepository extends Repository {

    constructor(){
        super();
    }

    async gerarAssembleias(consorcioId, quantidade, dataInicio, diaAssembleia){

        let dataBase = new Date(dataInicio);

        for(let i = 1; i <= quantidade; i++){

            let dataAssembleia = new Date(dataBase);

            // evita bug de data
            dataAssembleia.setDate(1);
            dataAssembleia.setMonth(dataBase.getMonth() + (i - 1));

            let ultimoDiaMes = new Date(
                dataAssembleia.getFullYear(),
                dataAssembleia.getMonth() + 1,
                0
            ).getDate();

            dataAssembleia.setDate(
                Math.min(diaAssembleia, ultimoDiaMes)
            );

            let dataFormatada = dataAssembleia.toISOString().split("T")[0];

            let sql = " INSERT INTO tb_assembleia (ass_numero, con_id, ass_data, cot_id) VALUES (?, ?, ?, ?)";

            let valores = [
                i,
                consorcioId,
                dataAssembleia,
                null 
            ];

            await this.banco.ExecutaComandoNonQuery(sql, valores);
        }

        return true;
    }

    async obter(id){

        let sql = "SELECT * FROM tb_assembleia WHERE ass_id = ?";

        let valores = [id];

        let colunas = await this.banco.ExecutaComando(sql, valores);

        if(colunas.length > 0){
            return AssembleiaEntity.toMap(colunas[0]);
        }

        return null;
    }

    //atualizar assembleia
    async registrarResultado(ass_id, cot_id){

    let sql = `
        UPDATE tb_assembleia
        SET cot_id = ?
        WHERE ass_id = ?
    `;

    let valores = [cot_id, ass_id]

    return await this.banco.ExecutaComandoNonQuery(sql, valores);
}

    async buscarPorId(id){

        let sql = `
            SELECT *
            FROM tb_assembleia
            WHERE ass_id = ?
        `;

        let valores = [id];

        let rows = await this.banco.ExecutaComando(sql, valores);

        if(rows.length > 0){
            return rows[0];
        }

        return null;
    }

   async listarPorConsorcio(con_id){

    let sql = `
        SELECT *
        FROM tb_assembleia
        WHERE con_id = ?
        ORDER BY ass_data ASC
    `;

    let valores = [con_id];
    let rows = await this.banco.ExecutaComando(sql, valores);
    let lista = [];

    for(let row of rows){
        lista.push(AssembleiaEntity.toMap(row));
    }

    return lista;
}
}