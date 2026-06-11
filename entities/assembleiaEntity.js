export default class AssembleiaEntity{

    #assId;
    #assNumero;
    #consorcioId;
    #assData;
    #cotaId;

    constructor(assId, assNumero, consorcioId, assData, cotaId){
        this.#assId = assId;
        this.#assNumero = assNumero;
        this.#consorcioId = consorcioId;
        this.#assData = assData;
        this.#cotaId = cotaId;
    }

    static toMap(row){

        return new AssembleiaEntity(
            row.ass_id,
            row.ass_numero,
            row.con_id,
            row.ass_data,
            row.cot_id
        );
    }

    toJSON(){
        return {
            ass_id: this.#assId,
            ass_numero: this.#assNumero,
            con_id: this.#consorcioId,
            ass_data: this.#assData,
            cot_id: this.#cotaId
        }
    }
}