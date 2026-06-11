import ConsorcioEntity from "../entities/consorcioEntity.js";
import Repository from "./repository.js";


export default class ConsorcioRepository extends Repository{

    constructor(){
        super();
    }

    async cadastrarConsorcio(consorcio){
        let sql = "INSERT INTO tb_consorcio (con_nome, usu_id, con_quantidadecotas, con_valorpremio, con_taxaadministracao, con_fundoreserva, con_valormensal, con_diaassembleia, con_datainicio, con_datafim, con_status, con_imagem, con_imagem_extensao) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

        let valores = [consorcio.consorcioNome, consorcio.usuarioId, consorcio.consorcioQuantCotas, consorcio.consorcioValorPremio, consorcio.consorcioTaxaAdm, 
            consorcio.consorcioFundoReserva, consorcio.consorcioValorMensal, consorcio.consorcioDiaAssembleia, consorcio.consorcioDataInicio, consorcio.consorcioDataFim,
            consorcio.consorcioStatus, consorcio.imagem, consorcio.extensao
        ];

        let resultado = await this.banco.ExecutaComandoLastInserted(sql, valores);

        consorcio.consorcioId = resultado;

        return true;
    }


    async listarConsorcios(){
        let sql = "select * from tb_consorcio";
        let listaConsorcio = [];
        let colunas = await this.banco.ExecutaComando(sql);
        
        for(let coluna of colunas){
            listaConsorcio.push(ConsorcioEntity.toMap(coluna));
        }
        return listaConsorcio;
    }
    async buscarPorId(id){

    let sql = `
        SELECT *
        FROM tb_consorcio
        WHERE con_id = ?
    `;

    let valores = [id];

    let resultado =
        await this.banco.ExecutaComando(sql, valores);

    if(resultado.length > 0){
        return resultado[0];
    }

    return null;
}

    async finalizarConsorcio(con_id){
        let sql = "UPDATE tb_consorcio SET con_status = 'FINALIZADO', con_datafim = NOW() WHERE con_id = ?";

        return await this.banco.ExecutaComandoNonQuery(sql, [con_id]);
    }

    async listarMeusConsorcios(usuId) {

    let sql = `
        SELECT *
        FROM tb_consorcio
        WHERE usu_id = ?
    `;

    let resultado =
        await this.banco.ExecutaComando(
            sql,
            [usuId]
        );

    let lista = [];

    for(let item of resultado){
        lista.push(
            ConsorcioEntity
                .toMap(item)
                .toJSON()
        );
    }

    return lista;
}

async listarDisponiveis(usuId) {

    let sql = `
        SELECT DISTINCT
            co.*
        FROM tb_consorcio co

        INNER JOIN tb_cota c
            ON c.con_id = co.con_id

        WHERE co.con_status = 'EM PROCESSO'
        AND co.usu_id <> ?
        AND c.usu_id IS NULL
        AND NOT EXISTS (
            SELECT 1
            FROM tb_cota cx
            WHERE cx.con_id = co.con_id
            AND cx.usu_id = ?
        )
    `;

    let resultado =
        await this.banco.ExecutaComando(
            sql,
            [usuId, usuId]
        );

    let lista = [];

    for(let item of resultado){
        lista.push(
            ConsorcioEntity
                .toMap(item)
                .toJSON()
        );
    }

    return lista;
}
}