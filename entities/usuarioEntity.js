


export default class UsuarioEntity {

    #usuarioId;
    #usuarioNome;
    #usuarioEmail;
    #usuarioSenha;
    #usuarioAtivo;


    get usuarioId(){
        return this.#usuarioId;
    }

    set usuarioId(value){
        this.#usuarioId = value;
    }

    get usuarioNome(){
        return this.#usuarioNome;
    }

    set usuarioNome(value){
        this.#usuarioNome = value;
    }

    get usuarioEmail(){
        return this.#usuarioEmail;
    }

    set usuarioEmail(value){
        this.#usuarioEmail = value;
    }

    get usuarioSenha(){
        return this.#usuarioSenha;
    }

    set usuarioSenha(value){
        this.#usuarioSenha = value;
    }

    get usuarioAtivo(){
        return this.#usuarioAtivo;
    }

    set usuarioAtivo(value){
        this.#usuarioAtivo = value;
    }

    constructor(usuarioId, usuarioNome, usuarioEmail, usuarioSenha, usuarioAtivo){
        this.#usuarioId = usuarioId;
        this.#usuarioNome = usuarioNome;
        this.#usuarioEmail = usuarioEmail;
        this.#usuarioSenha = usuarioSenha;
        this.#usuarioAtivo = usuarioAtivo;
    }

    toJSON(){
        return{
            id: this.#usuarioId,
            nome: this.#usuarioNome,
            email: this.#usuarioEmail,
            Ativo: this.#usuarioAtivo
            //tirei a senha daqui pq a senha não pode retornar pra tela lá
        }
    }

    validar(){
        if(this.#usuarioNome != null && this.#usuarioEmail != null && this.#usuarioSenha != null && this.#usuarioAtivo != null && this.#usuarioEmail.includes("@")){
            return true;
        }
        return false;
    }

    static toMap(coluna){
        let usuario = new UsuarioEntity(coluna["usu_id"],
            coluna["usu_nome"],
            coluna["usu_email"],
            coluna["usu_senha"],
            coluna["usu_ativo"]
        )
        return usuario;
    }
}