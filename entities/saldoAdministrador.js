import UsuarioEntity from "./usuarioEntity.js";


export default class SaldoAdministradorEntity {
    #saldoId;
    #usuId;
    #saldoValor
    #saldoDtAtualizacao;

    get saldoId(){
        return this.#saldoId;
    }

    set saldoId(value){
        this.#saldoId = value;
    }

    get usuId(){
        return this.#usuId;
    }

    set usuId(value){
        this.#usuId = value;
    }

    get saldoValor(){
        return this.#saldoValor;
    }

    set saldoValor(value){
        this.#saldoValor = value;
    }

    get saldoDtAtualizacao(){
        return this.#saldoDtAtualizacao;
    }

    set saldoDtAtualizacao(value){
        this.#saldoDtAtualizacao = value;
    }

    constructor(saldoId, usuId, saldoValor, saldoDtAtualizacao){
        this.#saldoId = saldoId;
        this.#usuId = usuId;
        this.#saldoValor = saldoValor;
        this.#saldoDtAtualizacao = saldoDtAtualizacao;
    }

    validar(){
        if(this.#saldoId != null && this.#usuId != null && this.#saldoValor != null && this.#saldoDtAtualizacao != null){
            return true;
        }
        return false;
    }

    static toMap(coluna){
        let saldoAdministrador = new SaldoAdministradorEntity(coluna['sad_id'],
            new UsuarioEntity( coluna['usu_id']),
            coluna['sad_valor'],
            coluna['sad_dataatualizacao']
        )
        return saldoAdministrador;
    }

    toJSON(){
        return{
            saldoId: this.#saldoId,
            usuId: this.#usuId,
            valorSaldo: this.#saldoValor,
            dataAtualizacao: this.#saldoDtAtualizacao
        }
    }

}