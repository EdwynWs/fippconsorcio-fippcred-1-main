import PagamentoRepository from "../repositories/pagamentoRepository.js";
import SaldoConsorcioRepository from "../repositories/saldoConsorcioRepository.js";
import SaldoAdministradorRepository from "../repositories/saldoAdministradorRepository.js";
import ConsorcioRepository from "../repositories/consorcioRepository.js";
import MovimentacaoConsorcioRepository from "../repositories/movimentacaoConsorcioRepository.js";
import MovimentacaoAdministradorRepository from "../repositories/movimentacaoAdministradorRepository.js";
import { ioGlobal } from "../sockets/socket.js";

import MovimentacaoConsorcioEntity from "../entities/movimentacaoConsorcioEntity.js";
import MovimentacaoAdministradorEntity from "../entities/movimentacaoAdministradorEntity.js";

import Repository from "../repositories/repository.js";
import CotaRepository from "../repositories/cotaRepository.js";

export default class WebhookController {

    #repoPagamento;
    #repoSaldoConsorcio;
    #repoSaldoAdm;
    #repoConsorcio;
    #repoMovConsorcio;
    #repoMovAdm;
    #repo;
    #repoCota;

    constructor(){
        this.#repoPagamento = new PagamentoRepository();
        this.#repoSaldoConsorcio = new SaldoConsorcioRepository();
        this.#repoSaldoAdm = new SaldoAdministradorRepository();
        this.#repoConsorcio = new ConsorcioRepository();
        this.#repoMovConsorcio = new MovimentacaoConsorcioRepository();
        this.#repoMovAdm = new MovimentacaoAdministradorRepository();
        this.#repo = new Repository();
        this.#repoCota = new CotaRepository();
    }

    async receberPagamento(req, res){
        console.log(JSON.stringify(req.body, null, 2));
        let transacaoAberta = false;

        try{
            const evento = req.body.event;
            const dados = req.body.data;

            if(evento !== "billing.paid"){
                return res.status(200).send("Evento ignorado");
            }

            const gatewayId = dados.billing.id;
            const valor = dados.payment.amount / 100;

            await this.#repo.banco.AbreTransacao();
            transacaoAberta = true;

            const pagamento = await this.#repoPagamento.buscarPorGatewayId(gatewayId);

            if(!pagamento){
                await this.#repo.banco.Rollback();
                return res.status(404).send("Pagamento não encontrado");
            }

            if(pagamento.pag_status === "CONFIRMADO"){
                await this.#repo.banco.Rollback();
                return res.status(200).send("Pagamento já processado");
            }

            const cota = await this.#repoCota.buscarPorId(pagamento.cot_id);

            if(!cota){
                await this.#repo.banco.Rollback();
                return res.status(404).send("Cota não encontrada");
            }

            const consorcio = await this.#repoConsorcio.buscarPorId(cota.con_id);

            if(!consorcio){
                await this.#repo.banco.Rollback();
                return res.status(404).send("Consórcio não encontrado");
            }

            const taxaAdm = valor * (consorcio.con_taxaadministracao / 100);
            const fundoReserva = valor * (consorcio.con_fundoreserva / 100);
            const fundoComum = valor - taxaAdm - fundoReserva;

            await this.#repoPagamento.marcarComoPago(pagamento.pag_id);

            await this.#repoSaldoConsorcio.creditar(
                consorcio.con_id,
                fundoComum + fundoReserva
            );

            await this.#repoSaldoAdm.creditar(
                consorcio.usu_id,
                taxaAdm
            );

            let movConsorcio = new MovimentacaoConsorcioEntity(
                null,
                consorcio.con_id,
                pagamento.pag_id,
                pagamento.ass_id,
                "ENTRADA",
                fundoComum + fundoReserva,
                new Date()
            );

            await this.#repoMovConsorcio.registrar(movConsorcio);

            let movAdm = new MovimentacaoAdministradorEntity(
                null,
                consorcio.usu_id,
                consorcio.con_id,
                pagamento.pag_id,
                "CREDITO",
                taxaAdm,
                new Date()
            );

            await this.#repoMovAdm.registrar(movAdm);

            await this.#repoCota.marcarComoPaga(pagamento.cot_id);

            ioGlobal.emit("pagamentoConfirmado", {
            pagamentoId: pagamento.pag_id,
            cotaId: pagamento.cot_id,
            assembleiaId: pagamento.ass_id
        });
            await this.#repo.banco.Commit();

            return res.status(200).send("Pagamento processado com sucesso");

        } catch(error){
            console.error(error);

            if(transacaoAberta){
                await this.#repo.banco.Rollback();
            }

            return res.status(500).send("Erro ao processar webhook");
        }
    }
}