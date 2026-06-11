import axios from "axios";

const API_URL = " ";

export default class PagamentoService {

    async gerarPix(valor, descricao, usuario){

        const response = await axios.post(
            API_URL,
            {

                frequency: "ONE_TIME",

                methods: ["PIX"],

                returnUrl: "http://localhost:5001/retorno",

                completionUrl: "http://localhost:5001/sucesso",

                customer: {
                    name: usuario.usu_nome,
                    email: usuario.usu_email,
                    taxId: "52998224725",
                    cellphone: "14999887766"
                },

                products: [
                    {
                        externalId: "pagamento_1",

                        name: descricao,

                        quantity: 1,

                        price: valor * 100
                    }
                ]

            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.ABACATE_TOKEN}`
                }
            }
        );

        return response.data;
    }
}