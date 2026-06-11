import AssembleiaRepository from "../repositories/assembleiaRepository.js";
import PagamentoRepository from "../repositories/pagamentoRepository.js";
import CotaRepository from "../repositories/cotaRepository.js";
import SaldoConsorcioRepositoy from "../repositories/saldoConsorcioRepository.js";
import Repository from "../repositories/repository.js";
import ConsorcioRepository from "../repositories/consorcioRepository.js";

export default class AssembleiaController {

    #repoAssembleia;
    #repoPagamento;
    #repoCota;
    #repoSaldoCon;
    #repo;
    #repoConsorcio;

    constructor() {
        this.#repoAssembleia = new AssembleiaRepository();
        this.#repoPagamento = new PagamentoRepository();
        this.#repoCota = new CotaRepository();
        this.#repoSaldoCon = new SaldoConsorcioRepositoy();
        this.#repo = new Repository();
        this.#repoConsorcio = new ConsorcioRepository();
    }

    async podeRealizarAssembleia(req, res) {
        try {
            let { ass_id } = req.params;
            let assembleia = await this.#repoAssembleia.buscarPorId(ass_id);

            if (!assembleia) {
                return res.status(404).json({
                    msg: "Assembleia não encontrada"
                });
            }
            if (assembleia.cot_id) {
                return res.status(400).json({
                    msg: "Assembleia já realizada"
                });
            }

            let con_id = assembleia.con_id;
            let consorcio = await this.#repoConsorcio.buscarPorId(con_id);

            if (!consorcio) {
                return res.status(404).json({
                    msg: "Consórcio não encontrado"
                });
            }
            if (Number(consorcio.usu_id) !== Number(req.usuario.usu_id)) {
                return res.status(403).json({
                    msg: "Você não pode realizar esta assembleia"
                });
            }

            let saldo = await this.#repoSaldoCon.obterSaldo(con_id);

            if (Number(saldo) < Number(consorcio.con_valorpremio)) {
                return res.status(400).json({
                    msg: "Saldo insuficiente para realizar assembleia"
                });
            }

            let totalCotas = await this.#repoCota.contarCotasPorConsorcio(con_id);
            let totalPagos = await this.#repoPagamento.contarPagamentosConfirmados(ass_id);

            if (Number(totalPagos) === Number(totalCotas)) {
                return res.status(200).json({
                    pode: true
                });
            }

            return res.status(200).json({
                pode: false,
                faltam: Number(totalCotas) - Number(totalPagos)
            });

        } catch (error) {
            console.error(error);

            return res.status(500).json({
                msg: "Erro ao verificar assembleia"
            });
        }
    }

    async realizarAssembleia(req, res) {
        try {
            let { ass_id } = req.params;

            await this.#repo.banco.AbreTransacao();

            let assembleia = await this.#repoAssembleia.buscarPorId(ass_id);

            if (!assembleia) {
                await this.#repo.banco.Rollback();

                return res.status(404).json({
                    msg: "Assembleia não encontrada"
                });
            }

            if (assembleia.cot_id) {
                await this.#repo.banco.Rollback();

                return res.status(400).json({
                    msg: "Assembleia já realizada"
                });
            }

            let hoje = new Date();
            let dataAssembleia = new Date(assembleia.ass_data);

            if (hoje < dataAssembleia) {
                await this.#repo.banco.Rollback();

                return res.status(400).json({
                    msg: "A assembleia ainda não pode ser realizada"
                });
            }

            let con_id = assembleia.con_id;

            let consorcio = await this.#repoConsorcio.buscarPorId(con_id);

            if (!consorcio) {
                await this.#repo.banco.Rollback();

                return res.status(404).json({
                    msg: "Consórcio não encontrado"
                });
            }

            if (Number(consorcio.usu_id) !== Number(req.usuario.usu_id)) {
                await this.#repo.banco.Rollback();

                return res.status(403).json({
                    msg: "Você não possui permissão para realizar esta assembleia"
                });
            }

            if (consorcio.con_status === "FINALIZADO") {
                await this.#repo.banco.Rollback();

                return res.status(400).json({
                    msg: "Este consórcio já está finalizado"
                });
            }

            let saldo = await this.#repoSaldoCon.obterSaldo(con_id);

            if (Number(saldo) < Number(consorcio.con_valorpremio)) {
                await this.#repo.banco.Rollback();

                return res.status(400).json({
                    msg: "Saldo insuficiente para pagar o prêmio"
                });
            }

            let totalCotas = await this.#repoCota.contarCotasPorConsorcio(con_id);
            let totalPagos = await this.#repoPagamento.contarPagamentosConfirmados(ass_id);

            if (Number(totalPagos) !== Number(totalCotas)) {
                await this.#repo.banco.Rollback();

                return res.status(400).json({
                    msg: "Nem todas as cotas realizaram o pagamento"
                });
            }

            await this.#repoCota.marcarInadimplentes(ass_id);

            let elegiveis = await this.#repoCota.listarElegiveis(con_id);

            if (elegiveis.length === 0) {
                await this.#repo.banco.Rollback();

                return res.status(400).json({
                    msg: "Não existem cotas elegíveis"
                });
            }

            let indice = Math.floor(Math.random() * elegiveis.length);
            let cotaSorteada = elegiveis[indice];

            await this.#repoCota.marcarContemplada(cotaSorteada.cot_id);

            await this.#repoAssembleia.registrarResultado(
                ass_id,
                cotaSorteada.cot_id
            );

            let debito = await this.#repoSaldoCon.debitar(
                con_id,
                consorcio.con_valorpremio
            );

            if (!debito) {
                await this.#repo.banco.Rollback();

                return res.status(400).json({
                    msg: "Erro ao debitar saldo do consórcio"
                });
            }

            let restantes = await this.#repoCota.listarElegiveis(con_id);

            if (restantes.length === 0) {
                await this.#repoConsorcio.finalizarConsorcio(con_id);
            }

            await this.#repo.banco.Commit();

            return res.status(200).json({
                msg: "Assembleia realizada com sucesso",
                contemplada: {
                    cot_id: cotaSorteada.cot_id,
                    cot_numero: cotaSorteada.cot_numero
                }
            });

        } catch (error) {
            console.error(error);

            await this.#repo.banco.Rollback();

            return res.status(500).json({
                msg: "Erro ao realizar assembleia"
            });
        }
    }

    async listarPorConsorcio(req, res) {
        try {
            let { con_id } = req.params;

            let consorcio = await this.#repoConsorcio.buscarPorId(con_id);

            if (!consorcio) {
                return res.status(404).json({
                    msg: "Consórcio não encontrado"
                });
            }

            if (Number(consorcio.usu_id) !== Number(req.usuario.usu_id)) {
                return res.status(403).json({
                    msg: "Você não pode acompanhar assembleias deste consórcio"
                });
            }

            let lista = await this.#repoAssembleia.listarPorConsorcio(con_id);

            return res.status(200).json(lista);

        } catch (error) {
            console.error(error);

            return res.status(500).json({
                msg: "Erro ao listar assembleias"
            });
        }
    }
}