export default class ConsorcioEntity {

    #consorcioId;
    #consorcioNome;
    #usuarioId;
    #consorcioQuantCotas;
    #consorcioValorPremio;
    #consorcioTaxaAdm;
    #consorcioFundoReserva;
    #consorcioValorMensal;
    #consorcioDiaAssembleia;
    #consorcioDataInicio;
    #consorcioDataFim;
    #consorcioStatus;
    #imagem;
    #extensao;

    constructor(
        consorcioId,
        consorcioNome,
        usuarioId,
        consorcioQuantCotas,
        consorcioValorPremio,
        consorcioTaxaAdm,
        consorcioFundoReserva,
        consorcioValorMensal,
        consorcioDiaAssembleia,
        consorcioDataInicio,
        consorcioDataFim,
        consorcioStatus,
        imagem = null,
        extensao = null
    ) {
        this.#consorcioId = consorcioId;
        this.#consorcioNome = consorcioNome;
        this.#usuarioId = usuarioId;
        this.#consorcioQuantCotas = consorcioQuantCotas;
        this.#consorcioValorPremio = consorcioValorPremio;
        this.#consorcioTaxaAdm = consorcioTaxaAdm;
        this.#consorcioFundoReserva = consorcioFundoReserva;
        this.#consorcioValorMensal = consorcioValorMensal;
        this.#consorcioDiaAssembleia = consorcioDiaAssembleia;
        this.#consorcioDataInicio = consorcioDataInicio;
        this.#consorcioDataFim = consorcioDataFim;
        this.#consorcioStatus = consorcioStatus;
        this.#imagem = imagem;
        this.#extensao = extensao;
    }

    get consorcioId() {
        return this.#consorcioId;
    }

    set consorcioId(value) {
        this.#consorcioId = value;
    }

    get consorcioNome() {
        return this.#consorcioNome;
    }

    set consorcioNome(value) {
        this.#consorcioNome = value;
    }

    get usuarioId() {
        return this.#usuarioId;
    }

    set usuarioId(value) {
        this.#usuarioId = value;
    }

    get consorcioQuantCotas() {
        return this.#consorcioQuantCotas;
    }

    set consorcioQuantCotas(value) {
        this.#consorcioQuantCotas = value;
    }

    get consorcioValorPremio() {
        return this.#consorcioValorPremio;
    }

    set consorcioValorPremio(value) {
        this.#consorcioValorPremio = value;
    }

    get consorcioTaxaAdm() {
        return this.#consorcioTaxaAdm;
    }

    set consorcioTaxaAdm(value) {
        this.#consorcioTaxaAdm = value;
    }

    get consorcioFundoReserva() {
        return this.#consorcioFundoReserva;
    }

    set consorcioFundoReserva(value) {
        this.#consorcioFundoReserva = value;
    }

    get consorcioValorMensal() {
        return this.#consorcioValorMensal;
    }

    set consorcioValorMensal(value) {
        this.#consorcioValorMensal = value;
    }

    get consorcioDiaAssembleia() {
        return this.#consorcioDiaAssembleia;
    }

    set consorcioDiaAssembleia(value) {
        this.#consorcioDiaAssembleia = value;
    }

    get consorcioDataInicio() {
        return this.#consorcioDataInicio;
    }

    set consorcioDataInicio(value) {
        this.#consorcioDataInicio = value;
    }

    get consorcioDataFim() {
        return this.#consorcioDataFim;
    }

    set consorcioDataFim(value) {
        this.#consorcioDataFim = value;
    }

    get consorcioStatus() {
        return this.#consorcioStatus;
    }

    set consorcioStatus(value) {
        this.#consorcioStatus = value;
    }

    get imagem() {
        return this.#imagem;
    }

    set imagem(value) {
        this.#imagem = value;
    }

    get extensao() {
        return this.#extensao;
    }

    set extensao(value) {
        this.#extensao = value;
    }

    validar() {
        return (
            this.#consorcioNome != null &&
            this.#usuarioId != null &&
            this.#consorcioQuantCotas != null &&
            this.#consorcioValorPremio != null &&
            this.#consorcioTaxaAdm != null &&
            this.#consorcioValorMensal != null &&
            this.#consorcioDataInicio != null &&
            this.#consorcioStatus != null
        );
    }

    static toMap(coluna) {
        return new ConsorcioEntity(
            coluna.con_id,
            coluna.con_nome,
            coluna.usu_id,
            coluna.con_quantidadecotas,
            coluna.con_valorpremio,
            coluna.con_taxaadministracao,
            coluna.con_fundoreserva,
            coluna.con_valormensal,
            coluna.con_diaassembleia,
            coluna.con_datainicio,
            coluna.con_datafim,
            coluna.con_status,
            coluna.con_imagem,
            coluna.con_imagem_extensao
        );
    }

    toJSON() {
         console.log(
        this.#consorcioNome,
        this.#imagem,
        this.#extensao
    );
        return {
            id: this.#consorcioId,
            nome: this.#consorcioNome,
            usuarioId: this.#usuarioId,
            quantidadeCotas: this.#consorcioQuantCotas,
            valorPremio: this.#consorcioValorPremio,
            taxaAdm: this.#consorcioTaxaAdm,
            fundoReserva: this.#consorcioFundoReserva,
            valorMensal: this.#consorcioValorMensal,
            diaAssembleia: this.#consorcioDiaAssembleia,
            dataInicio: this.#consorcioDataInicio,
            dataFim: this.#consorcioDataFim,
            status: this.#consorcioStatus,
            imagem: this.#imagem
                ? Buffer.from(this.#imagem).toString("base64")
                : null,
            extensao: this.#extensao
        };
    }
}