import ConsorcioEntity from "./consorcioEntity.js";
import UsuarioEntity from "./usuarioEntity.js";


export default class CotaEntity{
    #cotaId;
    #conscorcioId;
    #usuarioId;
    #cotaNumeros;
    #cotaStatus;

    get cotaId(){
        return this.#cotaId;
    }

    set cotaId(value){
        this.#cotaId = value;
    }

    get consorcioId(){
        return this.#conscorcioId;
    }

    set consorcioId(value){
        this.#conscorcioId = value;
    }

    get usuarioId(){
        return this.#usuarioId;
    }

    set usuarioId(value){
        this.#usuarioId = value;
    }

    get cotaNumeros(){
        return this.#cotaNumeros;
    }

    set cotaNumeros(value){
        this.#cotaNumeros = value;
    }

    get cotaStatus(){
        return this.#cotaStatus;
    }

    set cotaStatus(value){
        this.#cotaStatus = value;
    }

    constructor(cotaId, consorcioId, usuarioId, cotaNumeros, cotaStatus){
        this.#cotaId = cotaId;
        this.#conscorcioId = consorcioId;
        this.#usuarioId = usuarioId;
        this.#cotaNumeros = cotaNumeros;
        this.#cotaStatus = cotaStatus;
    }

    static toMap(coluna){

      return {
        cotaId: coluna.cot_id,
        numero: coluna.cot_numero,
        status: coluna.cot_status,
        consorcio: coluna.con_nome,
        usuario: coluna.usu_nome
    };
}

    toJSON(){
        return {
            cotaId: this.#cotaId,
            consorcioId: this.#conscorcioId,
            usuarioId: this.#usuarioId,
            NumerosDeCotas: this.#cotaNumeros,
            Status: this.#cotaStatus
        }
    }


}