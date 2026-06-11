import ImagemConsorcioEntity from "../entities/imagemConsorcioEntity.js";
import Repository from "./repository.js";


export default class ImagemConsorcioRepository extends Repository{

    constructor(){
        super();
    }

    async gravar(entidade){
        
        let sql = "insert into tb_imagem_consorcio (con_id, img_imagem) values (?, ?)";

        let valores = [entidade.consorcio.id, entidade.imagem];

        let result = await this.banco.ExecutaComandoNonQuery(sql, valores);
        return result;
    }

    async deletar(id){

        let sql = "delete  from tb_imagem_consorcio where img_id = ?";
        let valores = [id];

        let result = await this.banco.ExecutaComandoNonQuery(sql, valores);

        return result;
    }

    async deletarPorConsorcio(idConsorcio){

        let sql = "delete from tb_imagem_consorcio where con_id = ?";
        let valores = [id];

        let result = await this.banco.ExecutaComandoNonQuery(sql, valores);

        return result;
    }

    async listarPorConsorcio(idConsorcio){

        let sql = "select * from tb_imagem_consorcio where con_id = ?";
        let valores = [idConsorcio];

        let rows = await this.banco.ExecutaComando(sql, valores);
        let lista = [];

        for(let row of rows){
            lista.push(ImagemConsorcioEntity.toMap(row));
        }

        return lista;
    }
}