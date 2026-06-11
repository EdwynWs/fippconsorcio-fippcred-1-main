import ConsorcioEntity from "./consorcioEntity.js";


export default class SaldoConsorcioEntity{
    #saldoId;
    #consorcioId;
    #saldoValor;
    #saldoDataAtualizacao;

    get saldoId(){
        return this.#saldoId;
    }

    set saldoId(value){
        this.#saldoId = value;
    }

    get consorcioId(){
        return this.#consorcioId;
    }

    set consorcioId(value){
        this.#consorcioId = value;
    }

    get saldoValor(){
        return this.#saldoValor;
    }

    set saldoValor(value){
        this.#saldoValor = value;
    }

    get saldoDataAtualizacao(){
        return this.#saldoDataAtualizacao;
    }

    set saldoDataAtualizacao(value){
        this.#saldoDataAtualizacao = value;
    }

    constructor(saldoId, consorcioId, saldoValor, saldoDataAtualizacao){
        this.#saldoId = saldoId;
        this.#consorcioId = consorcioId;
        this.#saldoValor = saldoValor;
        this.#saldoDataAtualizacao = saldoDataAtualizacao;
    }

    static toMap(coluna){
        let saldoConsorcio = new SaldoConsorcioEntity(coluna['sal_id'],
            new ConsorcioEntity( coluna['con_nome']),
            coluna['sal_valor'],
            coluna['sal_dataatualizacao']
        )
        return saldoConsorcio;
    }

    validar(){
        if(this.#saldoId != null && this.#consorcioId != null && this.#saldoValor != null && this.#saldoDataAtualizacao != null){
            return true;
        }
        return false;
    }

    toJSON(){
        return{
            saldoId: this.#saldoId,
            consorcioId: this.#consorcioId,
            saldoValor: this.#saldoValor,
            dataAtualizacao: this.#saldoDataAtualizacao
        }
    }

}