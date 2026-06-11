import PagamentoService from "../services/pagamentoService.js";
import PagamentoRepository from "../repositories/pagamentoRepository.js";
import CotaRepository from "../repositories/cotaRepository.js";
import UsuarioRepository from "../repositories/usuarioRepositoy.js";

export default class PagamentoController {

    #repoPagamento;
    #repoCota;
    #repoUsuario;

    constructor() {

        this.#repoPagamento = new PagamentoRepository();
        this.#repoCota = new CotaRepository();
        this.#repoUsuario = new UsuarioRepository();
    }

    async gerarPagamento(req, res) {

        try {
            
            let { valor, cot_id, ass_id } = req.body;
console.log("VALOR RECEBIDO:", valor);
console.log("COTA:", cot_id);
console.log("ASSEMBLEIA:", ass_id);
            if (!ass_id || ass_id === "") {

                return res.status(400).json({
                    msg: "Informe a assembleia."
                });
            }

            let cota = await this.#repoCota.buscarPorId(cot_id);

            if (!cota) {

                return res.status(404).json({
                    msg: "Cota não encontrada"
                });
            }


           if (Number(cota.usu_id) !== Number(req.usuario.usu_id)) {

                return res.status(403).json({
                    msg: "Esta cota não pertence ao usuário."
                });
            }

            let pagamentoExistente =
                await this.#repoPagamento.buscarPagamentoAberto(
                    cot_id,
                    ass_id
                );

            if (pagamentoExistente) {

                if (pagamentoExistente.pag_status === "PENDENTE") {

                    return res.status(400).json({
                        msg: "Já existe um pagamento pendente para esta cota."
                    });
                }

                if (pagamentoExistente.pag_status === "CONFIRMADO") {

                    return res.status(400).json({
                        msg: "Esta parcela já foi paga."
                    });
                }
            }

            let usuario =
            await this.#repoUsuario.buscarPorId(
                req.usuario.usu_id
            );

            let service = new PagamentoService();

            let resposta = await service.gerarPix(
                valor,
                "Parcela consórcio",
                usuario
            );

            let pagamentoId = await this.#repoPagamento.criar({
                cot_id,
                ass_id,
                pag_valor: valor,
                pag_status: "PENDENTE"
            });


            await this.#repoPagamento.atualizarGatewayId(
                pagamentoId,
                resposta.data.id
            );

            return res.json({
                paymentUrl: resposta.data.url,
                gatewayId: resposta.data.id
            });

        }
        catch (error) {

            console.error("ERRO COMPLETO:");
            console.error(
                error.response?.data ||
                error.message ||
                error
            );

            return res.status(500).json({
                msg: "Erro ao gerar PIX",
                erro: error.response?.data || error.message
            });
        }
    }

    async listarPorCota(req, res) {

        try {

            let { cotId } = req.params;

            let lista =
                await this.#repoPagamento.listarPorCota(
                    cotId
                );

            if (lista.length === 0) {

                return res.status(404).json({
                    msg: "Nenhum pagamento encontrado"
                });
            }

            return res.status(200).json(lista);

        }
        catch (error) {

            console.error(error);

            return res.status(500).json({
                msg: "Erro ao processar a requisição!"
            });
        }
    }

    async status(req, res) {

        try {

            const { gatewayId } = req.params;

            const pagamento =
                await this.#repoPagamento.buscarPorGatewayId(
                    gatewayId
                );

            if (!pagamento) {

                return res.status(404).json({
                    msg: "Pagamento não encontrado"
                });
            }

            return res.json({
                status: pagamento.pag_status
            });

        }
        catch (error) {

            console.error(error);

            return res.status(500).json({
                msg: "Erro ao buscar status"
            });
        }
    }
}