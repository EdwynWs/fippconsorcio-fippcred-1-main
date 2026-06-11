import jwt from 'jsonwebtoken';
import UsuarioRepository from '../repositories/usuarioRepositoy.js';

const SECRET = "segredo";

export default async function autenticar(req, res, next){

    try{

        let token = req.cookies.token;

        if(!token){
            return res.status(401).json({msg: "Token não informado"});
        }

        // valida token
        let decoded = jwt.verify(token, SECRET);

        // busca usuário no banco
        let repo = new UsuarioRepository();

        let usuario = await repo.buscarPorId(decoded.id);

        if(!usuario){
            return res.status(404).json({msg: "Usuário não encontrado"});
        }

         if(usuario.usu_ativo !== 'S'){

            return res.status(403).json({
                msg: "Usuário inativo"
            });
        }

    
        req.usuario = usuario;

        next();

    }
    catch(error){

        console.log(error);

        return res.status(401).json({msg: "Token inválido"});
    }
}