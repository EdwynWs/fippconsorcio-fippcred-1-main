import UsuarioEntity from "../entities/usuarioEntity.js";
import UsuarioRepository from "../repositories/usuarioRepositoy.js";
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
const SECRET = "segredo";


export default class UsuarioController{

    #repoUsuario;

    constructor(){
        this.#repoUsuario = new UsuarioRepository();
    }

    async cadastroUsuario(req, res){
        try{
            let {usuarioNome, usuarioEmail, usuarioSenha, usuarioAtivo} = req.body;

            usuarioAtivo = usuarioAtivo === 'N' ? 'N' : 'S';
            let existente = await this.#repoUsuario.buscarPorEmail(usuarioEmail);

            if(existente){
                return res.status(400).json({msg: "Email já cadastrado"});
            }

            let senhaHash = await bcrypt.hash(usuarioSenha, 10);

            let usuario = new UsuarioEntity(null, usuarioNome, usuarioEmail, senhaHash, usuarioAtivo);

            if(usuario.validar()){
                let usuarioCadastrado = await this.#repoUsuario.cadastrarUsuario(usuario);

                return res.status(201).json(usuarioCadastrado);
            }
            else{
                return res.status(400).json({msg: "Parâmetros inválidos"});
            }
        }
        catch(error){
            console.error(error);
            return res.status(500).json({msg: "Erro ao processar requisição!"});
        }
    }

    async listarUsuarios(req, res){
        try{
            let usuario = await this.#repoUsuario.listarUsuarios();

            if(usuario.length == 0){
                return res.status(404).json({msg: "Nenhum usuario encontrado"});
            }
            else{
                return res.status(200).json(usuario);
            }
        }
        catch(error){
        console.error(error);
        return res.status(500).json({msg: "Erro ao processar a requisição"});
        }
    }

    async inativarUsuario(req, res){
        try{
            let { id } = req.params;
            let usuario = await this.#repoUsuario.obter(id);

            if(usuario != null){
                if(await this.#repoUsuario.inativarUsuario(id)){
                   return res.status(200).json({msg: "Usuario inativado com sucesso!"})
                }   
                throw new Error("Erro ao inativar usuario no banco de dados!");
            }
            else{
                res.status(404).json({msg: "Usuario nao encontrado!"});
            }

        }
        catch(error){
            console.error(error);
            return res.status(500).json({msg: "Erro ao processar a requisição!"});
        }
    }

    async login(req, res){
     try{
        let { usuarioEmail, usuarioSenha } = req.body;

        let usuario = await this.#repoUsuario.buscarPorEmail(usuarioEmail);
    

        if(!usuario){
            return res.status(401).json({msg: "Email ou senha inválidos"});
        }

        let senhaValida = false;

        if(usuario.usuarioSenha.startsWith('$2b$')){
            //senha criptografada (bcrypt)
            senhaValida = await bcrypt.compare(usuarioSenha, usuario.usuarioSenha);
        } else {
            senhaValida = usuarioSenha === usuario.usuarioSenha;
        }

        if(!senhaValida){
            return res.status(401).json({msg: "Email ou senha inválidos"});
        }

        if(usuario.usuarioAtivo === 'N'){
            return res.status(403).json({msg: "Usuário inativo"});
        }

        let token = jwt.sign(
            {
                id: usuario.usuarioId,
                nome: usuario.usuarioNome,
                email: usuario.usuarioEmail

            },
            SECRET,
            { expiresIn: "1h" }
        );
        res.cookie("token", token, {
                httpOnly: true,
                secure: false,
                sameSite: "lax"
            });

        return res.status(200).json({ token });

        } catch(error){
            console.error(error);
            return res.status(500).json({msg: "Erro no login"});
        }
    }


    async usuarioLogado(req, res){
        try{

            let usuario = req.usuario;

            if(usuario){
                return res.status(200).json(usuario);
            }
            return res.status(404).json({msg: "Usuario nao encontrado"});
        }

        catch(error){
            console.error(error);
            return res.status(500).json({msg: "Erro ao enviar a requisição!"})
        }
    }

    async logout(req, res) {
    try {
        res.clearCookie("token");
        return res.status(200).json({
            msg: "Logout realizado com sucesso"
        });
    } catch (error) {
        return res.status(500).json({
            msg: "Erro ao realizar logout",
            erro: error.message
        });
    }
   }


  async alterar(req, res){

    try{

        const { id } = req.params;

        const {usuarioNome, usuarioEmail, usuarioSenha, usuarioAtivo} = req.body;

        let usuarioExistente = await this.#repoUsuario.obter(id);

        if(!usuarioExistente){
            return res.status(404).json({ msg: "Usuario não encontrado"});
        }

        let senhaHash = await bcrypt.hash(usuarioSenha, 10);

        let usuario = new UsuarioEntity( id, usuarioNome, usuarioEmail, senhaHash, usuarioAtivo);

        if(usuario.validar()){

            if(await this.#repoUsuario.alterar(usuario)){

                return res.status(200).json({msg: "Usuario alterado com sucesso!"});
            }

            throw new Error("Erro ao alterar usuario no banco");
        }

        return res.status(400).json({ msg: "Dados inválidos"});

    }catch(error){

        console.error(error);

        return res.status(500).json({msg: "Erro ao alterar usuario"});
    }
 }

    async obter(req, res){
        try{
            let { id } = req.params;
            let usuario = await this.#repoUsuario.obter(id);

            if(!usuario){
                return res.status(404).json({
                    msg: "Usuario nao encontrado"
                });
            }

            return res.status(200).json(usuario);

        } catch(error){
            console.error(error);
            return res.status(500).json({
                msg: "Erro ao buscar usuario!"
            });
        }
    }

    async deletar(req, res){
        try{
            const { id } = req.params;
            
            let usuario = await this.#repoUsuario.obter(id);
            
            if(!usuario){
                return res.status(404).json({
                    msg: "Usuario não encontrado"
                });
            }
            
            if(await this.#repoUsuario.deletar(id)){
                return res.status(200).json({
                    msg: "Usuario excluido com sucesso!"
                });
            }
            
            throw new Error("Erro ao excluir usuario do banco de dados!");
            
        } catch(error){
            console.error(error);
            return res.status(500).json({
                msg: "Erro ao processar a requisição!"
            });
        }
    }
}