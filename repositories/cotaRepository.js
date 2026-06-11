import CotaEntity from "../entities/cotaEntity.js";
import Repository from "./repository.js";
import UsuarioRepository from "./usuarioRepositoy.js";


export default class CotaRepository extends Repository{

    constructor(){
        super();
    }

    async GerarCotas(consorcioId, consorcioQuantCotas){

        let sql = "INSERT INTO tb_cota (con_id, usu_id, cot_numero, cot_status) VALUES (?, ?, ?, ?) ";

        for(let i=1; i <= consorcioQuantCotas;  i++){

          let valores = [consorcioId, null, i, "REGULAR"];

          await this.banco.ExecutaComandoLastInserted(sql, valores);
        }

        return true;

    }

    async vincularCota(cotId, usuId){
        let sql = "UPDATE tb_cota SET usu_id = ? WHERE cot_id = ? AND usu_id IS NULL"

        let valores = [usuId, cotId];

        let resultado = await this.banco.ExecutaComandoNonQuery(sql, valores);

        return resultado;
    }

    async listarCotas(){
        let sql = `SELECT
        c.cot_id,
        c.cot_numero,
        c.cot_status,
        con.con_nome,
        u.usu_nome
            FROM tb_cota c
            INNER JOIN tb_consorcio con
                ON con.con_id = c.con_id
            LEFT JOIN tb_usuario u
                ON u.usu_id = c.usu_id
        `;

        let listaCotas = [];

        let colunas = await this.banco.ExecutaComando(sql);

        for(let coluna of colunas){
            listaCotas.push(CotaEntity.toMap(coluna))
        }
        return listaCotas;
    }

    async buscarPorId(cotId){
    let sql = "SELECT * FROM tb_cota WHERE cot_id = ?";

    let resultado = await this.banco.ExecutaComando(sql, [cotId]);

    return resultado.length > 0 ? resultado[0] : null;
}
    //listar as cotas disponiveis 
   async listarElegiveis(con_id){

    let sql = `
        SELECT * 
        FROM tb_cota 
        WHERE con_id = ?
        AND cot_status != 'CONTEMPLADA'
        AND cot_status != 'INADIMPLENTE'
        AND usu_id IS NOT NULL
    `;

    let valores = [con_id];
    
    let resultado = await this.banco.ExecutaComando(sql, valores);

    return resultado;
  }

    async marcarContemplada(cot_id){

        let sql = `
            UPDATE tb_cota 
            SET cot_status = "CONTEMPLADA"
            WHERE cot_id = ?
        `;
        
        let valores = [cot_id];

        return await this.banco.ExecutaComandoNonQuery(sql, valores);
    }

    //buscar o consorcio pela tabela cota e devolver no webhook
    async buscasConsorcio(con_id){
        let sql = "SELECT * FROM tb_cota WHERE con_id = ?";

        let valores = [con_id];

        return await this.banco.ExecutaComando(sql, valores);

    }

    async marcarComoPaga(cotId){

        let sql = `
            UPDATE tb_cota
            SET cot_status = 'REGULAR'
            WHERE cot_id = ?
        `;

        return await this.banco.ExecutaComandoNonQuery(sql, [cotId]);
    }

async contarCotasPorConsorcio(con_id){

    let sql = `
        SELECT COUNT(*) AS total
        FROM tb_cota
        WHERE con_id = ?
    `;

    let valores = [con_id];

    let rows = await this.banco.ExecutaComando(sql, valores);

    if(rows.length > 0){
        return rows[0].total;
    }

    return 0;
}

async marcarInadimplentes(ass_id){

    let sql = `
        UPDATE tb_cota c
        SET c.cot_status = 'INADIMPLEMTE'
        WHERE c.cot_id NOT IN (

            SELECT p.cot_id
            FROM tb_pagamento p
            WHERE p.ass_id = ?
            AND p.pag_status = 'CONFIRMADO'
        )
    `;

    return await this.banco.ExecutaComandoNonQuery(sql, [ass_id]);
}

async buscarPrimeiraLivre(consorcioId){

    let sql = `
        SELECT *
        FROM tb_cota
        WHERE con_id = ?
        AND usu_id IS NULL
        LIMIT 1
    `;

    let resultado =
        await this.banco.ExecutaComando(
            sql,
            [consorcioId]
        );

    if(resultado.length > 0)
        return resultado[0];

    return null;
}

async vincularUsuario(cotaId, usuarioId){

    let sql = `
        UPDATE tb_cota
        SET usu_id = ?
        WHERE cot_id = ?
        AND usu_id IS NULL
    `;

    return await this.banco.ExecutaComandoNonQuery(sql, [usuarioId, cotaId]);
}

async listarPorUsuario(usuId){

    let sql = `
        SELECT DISTINCT
            c.cot_id,
            c.cot_numero,
            c.cot_status,
            co.con_nome,
            dono.usu_nome AS administrador_nome,
            participante.usu_nome AS participante_nome
        FROM tb_cota c

        INNER JOIN tb_consorcio co
            ON co.con_id = c.con_id

        LEFT JOIN tb_usuario participante
        ON participante.usu_id = c.usu_id

        INNER JOIN tb_usuario dono
            ON dono.usu_id = co.usu_id

        WHERE c.usu_id = ?
        OR co.usu_id = ?
    `;

    const resultado =
        await this.banco.ExecutaComando(
            sql,
            [usuId, usuId]
        );

    return resultado;
}

async buscarPorUsuarioEConsorcio(usuId, conId) {
    let sql = `
        SELECT *
        FROM tb_cota
        WHERE usu_id = ?
        AND con_id = ?
        LIMIT 1
    `;

    let resultado = await this.banco.ExecutaComando(
        sql,
        [usuId, conId]
    );

    if (resultado.length > 0) {
        return resultado[0];
    }

    return null;
}

  async listarMinhasCotasCompradas(usuId) {
    let sql = `
        SELECT
            c.cot_id,
            c.cot_numero,
            c.cot_status,
            co.con_id,
            co.con_nome,
            co.con_valorpremio,
            co.con_valormensal,
            dono.usu_nome AS administrador_nome,
            participante.usu_nome AS participante_nome
        FROM tb_cota c

        INNER JOIN tb_consorcio co
            ON co.con_id = c.con_id

        INNER JOIN tb_usuario participante
            ON participante.usu_id = c.usu_id

        INNER JOIN tb_usuario dono
            ON dono.usu_id = co.usu_id

        WHERE c.usu_id = ?
    `;

    return await this.banco.ExecutaComando(sql, [usuId]);
}

async listarCotasDosMeusConsorcios(usuId) {
    let sql = `
        SELECT
            c.cot_id,
            c.cot_numero,
            c.cot_status,
            co.con_id,
            co.con_nome,
            co.con_valorpremio,
            co.con_valormensal,
            participante.usu_nome AS participante_nome
        FROM tb_cota c

        INNER JOIN tb_consorcio co
            ON co.con_id = c.con_id

        LEFT JOIN tb_usuario participante
            ON participante.usu_id = c.usu_id

        WHERE co.usu_id = ?
    `;

    return await this.banco.ExecutaComando(sql, [usuId]);
}

}