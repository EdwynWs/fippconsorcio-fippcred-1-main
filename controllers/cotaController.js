import CotaRepository from "../repositories/cotaRepository.js";
import Repository from "../repositories/repository.js";
import UsuarioRepository from "../repositories/usuarioRepositoy.js";
import ConsorcioRepository from "../repositories/consorcioRepository.js";

export default class CotaController {

    #repoCota;
    #repoUsuario;
    #repo;
    #repoConsorcio;

    constructor() {
        this.#repoCota = new CotaRepository();
        this.#repo = new Repository();
        this.#repoUsuario = new UsuarioRepository();
        this.#repoConsorcio = new ConsorcioRepository();
    }

    async vincularCota(req, res) {
    try {
        let { cotId, usuId } = req.body;
        let usuarioLogadoId = req.usuario.usu_id;

        if (!cotId || !usuId) {
            return res.status(400).json({
                msg: "Informe a cota e o usuário"
            });
        }

        await this.#repo.banco.AbreTransacao();

        let usuario = await this.#repoUsuario.obter(usuId);

        if (!usuario) {
            await this.#repo.banco.Rollback();
            return res.status(404).json({
                msg: "Usuário não encontrado"
            });
        }

        let cota = await this.#repoCota.buscarPorId(cotId);

        if (!cota) {
            await this.#repo.banco.Rollback();
            return res.status(404).json({
                msg: "Cota não encontrada"
            });
        }

        let consorcio = await this.#repoConsorcio.buscarPorId(cota.con_id);

        if (!consorcio) {
            await this.#repo.banco.Rollback();
            return res.status(404).json({
                msg: "Consórcio não encontrado"
            });
        }

        if (Number(consorcio.usu_id) !== Number(usuarioLogadoId)) {
            await this.#repo.banco.Rollback();
            return res.status(403).json({
                msg: "Você só pode gerenciar cotas dos seus consórcios"
            });
        }

        if (consorcio.con_status === "FINALIZADO") {
            await this.#repo.banco.Rollback();
            return res.status(400).json({
                msg: "Não é possível vincular cota em consórcio finalizado"
            });
        }

        if (Number(consorcio.usu_id) === Number(usuId)) {
            await this.#repo.banco.Rollback();
            return res.status(400).json({
                msg: "O administrador não pode participar do próprio consórcio"
            });
        }

        if (cota.usu_id) {
            await this.#repo.banco.Rollback();
            return res.status(400).json({
                msg: "Cota já vinculada a um usuário"
            });
        }

        let jaParticipa = await this.#repoCota.buscarPorUsuarioEConsorcio(
            usuId,
            cota.con_id
        );

        if (jaParticipa) {
            await this.#repo.banco.Rollback();
            return res.status(400).json({
                msg: "Este usuário já possui uma cota neste consórcio"
            });
        }

        await this.#repoCota.vincularCota(cotId, usuId);

        await this.#repo.banco.Commit();

        return res.status(200).json({
            msg: "Cota vinculada com sucesso"
        });

    } catch (error) {
        console.error(error);

        await this.#repo.banco.Rollback();

        return res.status(500).json({
            msg: "Erro ao processar a requisição"
        });
    }
   }

    async participar(req, res) {
        try {
            let usuarioId = req.usuario.usu_id;
            let { consorcioId } = req.body;

            if (!consorcioId) {
                return res.status(400).json({
                    msg: "Informe o consórcio"
                });
            }

            await this.#repo.banco.AbreTransacao();

            let consorcio = await this.#repoConsorcio.buscarPorId(consorcioId);

            if (!consorcio) {
                await this.#repo.banco.Rollback();
                return res.status(404).json({
                    msg: "Consórcio não encontrado"
                });
            }

            if (consorcio.con_status === "FINALIZADO") {
                await this.#repo.banco.Rollback();
                return res.status(400).json({
                    msg: "Consórcio finalizado"
                });
            }

            if (Number(consorcio.usu_id) === Number(usuarioId)) {
                await this.#repo.banco.Rollback();
                return res.status(400).json({
                    msg: "O administrador não pode participar do próprio consórcio"
                });
            }

            let jaParticipa =
                await this.#repoCota.buscarPorUsuarioEConsorcio(
                    usuarioId,
                    consorcioId
                );

            if (jaParticipa) {
                await this.#repo.banco.Rollback();
                return res.status(400).json({
                    msg: "Você já possui uma cota neste consórcio"
                });
            }

            let cota = await this.#repoCota.buscarPrimeiraLivre(consorcioId);

            if (!cota) {
                await this.#repo.banco.Rollback();
                return res.status(400).json({
                    msg: "Não existem cotas disponíveis"
                });
            }

            await this.#repoCota.vincularUsuario(
                cota.cot_id,
                usuarioId
            );

            await this.#repo.banco.Commit();

            return res.status(200).json({
                msg: "Participação realizada com sucesso"
            });

        } catch (error) {
            console.error(error);
            await this.#repo.banco.Rollback();

            return res.status(500).json({
                msg: "Erro interno"
            });
        }
    }

    async listarCotas(req, res) {
        try {
            let cotas = await this.#repoCota.listarCotas();

            return res.status(200).json(cotas);

        } catch (error) {
            console.error(error);

            return res.status(500).json({
                msg: "Erro ao processar a requisição"
            });
        }
    }

    async listarMinhas(req, res) {
        try {
            let usuId = req.usuario.usu_id;

            let cotas = await this.#repoCota.listarMinhasCotasCompradas(usuId);

            return res.status(200).json(cotas);

        } catch (error) {
            console.error(error);

            return res.status(500).json({
                msg: "Erro ao listar cotas"
            });
        }
    }

    async listarGestao(req, res) {
    try {
        let usuId = req.usuario.usu_id;

        let cotas = await this.#repoCota.listarCotasDosMeusConsorcios(usuId);

        return res.status(200).json(cotas);

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            msg: "Erro ao listar cotas dos seus consórcios"
        });
    }
   }
}