import AssembleiaEntity from "./assembleiaEntity.js";
import CotaEntity from "./cotaEntity.js";


export default class PagamentoEntity{
    #pagId;
    #cotaId;
    #assembleiaId;
    #pagStatus;
    #pagDataGeracao;
    #pagDataPagamento;
    #pagValor;


    get pagId(){
        return this.#pagId;
    }

    set pagId(value){
        this.#pagId = value;
    }

    get cotaId(){
        return this.#cotaId;
    }

    set cotaId(value){
        return this.#cotaId = value;
    }

    get assembleiaId(){
        return this.#assembleiaId;
    }

    set assembleiaId(value){
        this.#assembleiaId = value;
    }

    get pagStatus(){
        return this.#pagStatus;
    }

    set pagStatus(value){
        this.#pagStatus = value;
    }

    get pagDataGeracao(){
        return this.#pagDataGeracao;
    }

    set pagDataGeracao(value){
        this.#pagDataGeracao = value;
    }

    get pagDataPagamento(){
        return this.#pagDataPagamento;
    }

    set pagDataPagamento(value){
        this.#pagDataPagamento = value;
    }

    get pagValor(){
        return this.#pagValor;
    }

    set pagValor(value){
        this.#pagValor = value;
    }

    constructor(pagId, cotaId, assembleiaId, pagStatus, pagDataGeracao, pagDataPagamento, pagValor){
        this.#pagId = pagId;
        this.#cotaId = cotaId;
        this.#assembleiaId = assembleiaId;
        this.#pagStatus = pagStatus;
        this.#pagDataGeracao = pagDataGeracao;
        this.#pagDataPagamento = pagDataPagamento;
        this.#pagValor = pagValor;
    }

    static toMap(coluna){
        let pagamentos = new PagamentoEntity(coluna['pag_id'],
            new CotaEntity(coluna['cot_id']),
            new AssembleiaEntity(coluna['ass_id']),
            coluna['pag_status'],
            coluna['pag_datageracao'],
            coluna['pag_datapagamento'],
            coluna['pag_valor']
        )
        return pagamentos;
    }

    toJSON(){
        return{
            id: this.#pagId,
            cota: this.#cotaId,
            assembleia: this.#assembleiaId,
            status: this.#pagStatus,
            DtGeracao: this.#pagDataGeracao,
            DtPagamento: this.#pagDataPagamento,
            valor: this.#pagValor
        }
    }




}