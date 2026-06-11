import ConsorcioEntity from "./consorcioEntity.js";
import Entity from "./entity.js";


export default class ImagemConsorcioEntity extends Entity{
    #id;
    #consorcio;
    #imagem
    #extensao;

     get id() {
        return this.#id;
    }
    set id(value) {
        this.#id = value;
    }
    get consorcio() {
        return this.#consorcio;
    }
    set consorcio(value) {
        this.#consorcio = value;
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

    constructor(id, consorcio, imagem, extensao) {
        super();
        this.#id = id;
        this.#consorcio = consorcio;
        this.#imagem = imagem;
        this.#extensao = extensao;
    }

    validar() {
        if(this.#extensao == "png" || 
            this.#extensao == "jpg" || 
            this.#extensao == "jpeg") {
            return true;
        }

        return false;
    }

    static toMap(row){
        return new ImagemConsorcioEntity(row["img_id"], new ConsorcioEntity(row["con_id"]), "data:image/jpeg;base64," + row["img_imagem"].toString("base64"))
    }
}