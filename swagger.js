import swaggerAutogen from "swagger-autogen";

const doc = {

    info: {
        title: "Sistema de Gerenciamento de Consórcios - FIPP",
        description: "Código completo do sistema de consórcio"
    },

    host: "localhost:5001",

    schemes: ["http"],

    components: {

        securitySchemes: {

            jwt: {
                type: "apiKey",
                in: "cookie",
                name: "token",
                description: "JWT armazenado em cookie"
            }

        },

        schemas: {

            usuario: {
                usuarioNome: "Pedro",
                usuarioEmail: "pedro@gmail.com",
                usuarioSenha: "123456"
            },

            login: {
                usuarioEmail: "pedro@gmail.com",
                usuarioSenha: "123456"
            },

            consorcio: {
                consorcioNome: "Consórcio Civic",
                consorcioQuantCotas: 60,
                consorcioValorPremio: 80000,
                consorcioTaxaAdm: 15,
                consorcioFundoReserva: 5,
                consorcioDiaAssembleia: 10,
                consorcioDataInicio: "2026-06-01"
            },

            pagamento: {
                valor: 1000,
                cot_id: 1,
                ass_id: 1
            }

        }
    },

    security: [
        {
            jwt: []
        }
    ]
};

const outputJson = "./swagger-output.json";

const routes = [
    "./server.js"
];

swaggerAutogen({ openapi: "3.0.0" })(
    outputJson,
    routes,
    doc
).then(async () => {

    await import("./server.js");

});