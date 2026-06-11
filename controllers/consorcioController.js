import ConsorcioEntity from "../entities/consorcioEntity.js";
import ConsorcioRepository from "../repositories/consorcioRepository.js";
import RotaRepository from "../repositories/cotaRepository.js";
import Repository from "../repositories/repository.js";
import SaldoAdministradorRepositoy from "../repositories/saldoAdministradorRepository.js";
import SaldoConsorcioRepositoy from "../repositories/saldoConsorcioRepository.js";
import UsuarioRepository from "../repositories/usuarioRepositoy.js";
import AssembleiaRepository from "../repositories/assembleiaRepository.js";
import ImagemConsorcioRepository from "../repositories/imagemConsorcioRepository.js";
import ImagemConsorcioEntity from "../entities/imagemConsorcioEntity.js";



export default class ConsorcioController{

    #repoUsuario;
    #repoConsorcio;
    #repo;
    #repoCota;
    #repoSaldoConsorcio;
    #reposaldoAdm;
    #repoAssembleia;
    #repoImagens;

    constructor(){
        this.#repoConsorcio = new ConsorcioRepository();
        this.#repoUsuario = new UsuarioRepository();
        this.#repo = new Repository();
        this.#repoCota = new RotaRepository();
        this.#repoSaldoConsorcio = new SaldoConsorcioRepositoy();
        this.#reposaldoAdm = new SaldoAdministradorRepositoy();
        this.#repoAssembleia = new AssembleiaRepository();
        this.#repoImagens = new ImagemConsorcioRepository();
    }


    async criarConsorcio(req, res){

        try{
             
            await this.#repo.banco.AbreTransacao();

            //não recebe req.body direto, mas do jwt
            let usuarioId = req.usuario.usu_id;
            let {consorcioNome, consorcioQuantCotas, consorcioValorPremio, consorcioTaxaAdm, 
                consorcioFundoReserva, consorcioDiaAssembleia, consorcioDataInicio, consorcioDataFim } = req.body;

           //calculando o valorMensal direto já
            consorcioValorPremio = Number(consorcioValorPremio);
            consorcioQuantCotas = Number(consorcioQuantCotas);

            let taxa = Number(consorcioTaxaAdm) / 100;
            let fundo = Number(consorcioFundoReserva) / 100;

            let valorBase = consorcioValorPremio / consorcioQuantCotas;

            let consorcioValorMensal =
                valorBase +
                (valorBase * taxa) +
                (valorBase * fundo);

            let consorcioStatus = "EM PROCESSO";
            if (!consorcioDataInicio) {
                return res.status(400).json({
                    msg: "Data de início é obrigatória"
                });
            }
            let dataFim = new Date(consorcioDataInicio);

            dataFim.setMonth(
                dataFim.getMonth() + Number(consorcioQuantCotas)
            );

            consorcioDataFim =
                dataFim.toISOString().split("T")[0];

            let consorcio = new ConsorcioEntity(null, consorcioNome, usuarioId, consorcioQuantCotas, consorcioValorPremio, taxa, fundo, consorcioValorMensal,
                consorcioDiaAssembleia, consorcioDataInicio, consorcioDataFim, consorcioStatus);
                
             if(consorcio.validar()){
                
              if(req.files && req.files.length > 0){

                let imagem = req.files[0];
                        
                consorcio.imagem = imagem.buffer;
                consorcio.extensao = imagem.mimetype.split("/").pop();
            }
            
            await this.#repoConsorcio.cadastrarConsorcio(consorcio);

                let conId = consorcio.consorcioId;

                // gerar cotas no banco 
                await this.#repoCota.GerarCotas(conId, consorcioQuantCotas);  

                // gerar assembleias 👇
                await this.#repoAssembleia.gerarAssembleias(
                    conId,
                    consorcioQuantCotas,
                    consorcioDataInicio,
                    consorcioDiaAssembleia
                );

                //criar saldo do consorcio
                await this.#repoSaldoConsorcio.criarSaldoInicial(conId);

                //saldo do administrador
                let saldoAdm = await this.#reposaldoAdm.buscarPorUsuario(usuarioId);

                if(!saldoAdm){
                    await this.#reposaldoAdm.criarSaldoInicial(usuarioId);
                }

                await this.#repo.banco.Commit();
                return res.status(201).json({msg: "Consórcio criado com sucesso"});
             
             }   
             else{
                await this.#repo.banco.Rollback();
                return res.status(400).json({msg: "Parametros invalidos!"});
             }

        }
        catch(error){
            await this.#repo.banco.Rollback();
            console.error(error);
            return res.status(500).json({msg: "Erro ao processar a requisição!"});
        }
    }

    async listarConsorcios(req, res){

    try{
        let consorcios = await this.#repoConsorcio.listarConsorcios();
        return res.status(200).json(consorcios);
    }
    catch(error){
        console.error(error);
        return res.status(500).json({msg: "Erro ao processar a requisição!"});
    }
   }

   async imagens(req, res){
    let {id} = req.params;
    let lista = await this.#repoImagens.listarPorConsorcio(id);

    if(lista.length > 0){
        return res.status(200).json(lista);
    }
    else{
        return res.status(404).json({msg: "Nenhuma imagem encontrada"});
    }
   }

   async listarMeus(req,res){

    try{

        let usuId = req.usuario.usu_id;

        let lista =
            await this.#repoConsorcio
            .listarMeusConsorcios(usuId);

        return res.status(200).json(lista);

    }
    catch(error){

        console.log(error);

        return res.status(500).json({
            msg:"Erro interno"
        });
    }
}

 async listarDisponiveis(req, res) {
    try {
        let usuId = req.usuario.usu_id;

        let lista = await this.#repoConsorcio.listarDisponiveis(usuId);

        return res.status(200).json(lista);

    } catch (error) {
        console.log(error);

        return res.status(500).json({msg: "Erro interno"});
    }
}

}