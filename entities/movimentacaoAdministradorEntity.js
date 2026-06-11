import ConsorcioEntity from "./consorcioEntity.js";
import PagamentoEntity from "./pagamentoEntity.js";
import UsuarioEntity from "./usuarioEntity.js";



export default class MovimentacaoAdministradorEntity {

    #movId;
    #usuId;
    #conId;
    #pagId;
    #movTipo
    #movValor;
    #movData;


    get movId(){
        return this.#movId;
    }

    set movId(value){
        this.#movId = value;
    }

    get usuId(){
        return this.#usuId;
    }

    set usuId(value){
        this.#usuId = value;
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

    constructor(movId, usuId, conId, pagId,movTipo, movValor, movData){
        this.#movId = movId;
        this.#usuId = usuId
        this.#conId = conId;
        this.#pagId = pagId;
        this.#movTipo = movTipo;
        this.#movValor = movValor;
        this.#movData = movData;
    }

    static toMap(coluna){
            let movAdmin = new MovimentacaoAdministradorEntity(coluna['mva_id'],
              new  UsuarioEntity (coluna['usu_id']), 
              new ConsorcioEntity(coluna['con_id']),
              new PagamentoEntity(coluna['pag_id']),
                coluna['mva_tipo'],
                coluna['mva_valor'],
                coluna['mva_data']
            )
            return movAdmin;
        }

    toJSON(){
        return {
            id: this.#movId,
            usuario: this.#usuId,
            consorcio: this.#conId,
            pagamento: this.#pagId,
            Tipo: this.#movTipo,
            valor: this.#movValor,
            data: this.#movData
        }
            
        
    }    
}