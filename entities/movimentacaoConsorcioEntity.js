import AssembleiaEntity from "./assembleiaEntity.js";
import ConsorcioEntity from "./consorcioEntity.js";
import PagamentoEntity from "./pagamentoEntity.js";


export default class MovimentacaoConsorcioEntity {

    #movId;
    #conId;
    #pagId;
    #assId;
    #movTipo
    #movValor;
    #movData;


    get movId(){
        return this.#movId;
    }

    set movId(value){
        this.#movId = value;
    }

    get conId(){
        return this.#conId;
    }

    set conId(value){
        this.#conId = value;
    }


    get pagId(){
        return this.#pagId;
    }

    set pagId(value){
        this.#pagId = value;
    }

    get assId(){
        return this.#assId;
    }

    set assId(value){
        this.#assId = value;
    }

    get movTipo(){
        return this.#movTipo;
    }

    set movTipo(value){
        this.#movTipo = value;
    }

    get movValor(){
        return this.#movValor;
    }

    set movValor(value){
        this.#movValor = value;
    }

    get movData(){
        return this.#movData;
    }

    set movData(value){
        this.#movData = value;
    }

    constructor(movId, conId, pagId, assId,movTipo, movValor, movData){
        this.#movId = movId;
        this.#conId = conId;
        this.#pagId = pagId;
        this.#assId = assId;
        this.#movTipo = movTipo;
        this.#movValor = movValor;
        this.#movData = movData;
    }

    static toMap(coluna){
            let movConsorcio = new MovimentacaoConsorcioEntity(coluna['mov_id'],
              new ConsorcioEntity  (coluna['con_id']),
              new PagamentoEntity (coluna['pag_id']),
              new AssembleiaEntity (coluna['ass_id']),
                coluna['mov_tipo'],
                coluna['mov_valor'],
                coluna['mov_data']
            )
            return movConsorcio;
        }

    toJSON(){
        return {
            id: this.#movId,
            consorcio: this.#conId,
            pagamento: this.#pagId,
            assembleia: this.#assId,
            Tipo: this.#movTipo,
            valor: this.#movValor,
            data: this.#movData
        }
            
        
    }    
}