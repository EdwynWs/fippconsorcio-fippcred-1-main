export default function Planos(){

    return(
        <section className="py-5 bg-light" id="planos">

            <div className="container">

                <div className="text-center mb-5">

                    <h2 className="fw-bold">
                        Planos Disponíveis
                    </h2>

                    <p className="text-muted">
                        Escolha o consórcio ideal para você
                    </p>

                </div>

                <div className="row g-4">

                    <div className="col-md-4">

                        <div className="card border-0 shadow-lg h-100 p-4">

                            <h3 className="fw-bold mb-3">
                                Moto
                            </h3>

                            <h1 className="text-primary fw-bold mb-4">
                                R$ 299
                            </h1>

                            <ul className="list-group list-group-flush mb-4">

                                <li className="list-group-item">
                                    48 parcelas
                                </li>

                                <li className="list-group-item">
                                    Sorteios mensais
                                </li>

                                <li className="list-group-item">
                                    Lance embutido
                                </li>

                            </ul>

                            <button className="btn btn-primary w-100">
                                Escolher Plano
                            </button>

                        </div>

                    </div>

                    <div className="col-md-4">

                        <div className="card border-0 shadow-lg h-100 p-4">

                            <span className="badge bg-warning text-dark mb-3">
                                MAIS POPULAR
                            </span>

                            <h3 className="fw-bold mb-3">
                                Carro
                            </h3>

                            <h1 className="text-primary fw-bold mb-4">
                                R$ 799
                            </h1>

                            <ul className="list-group list-group-flush mb-4">

                                <li className="list-group-item">
                                    60 parcelas
                                </li>

                                <li className="list-group-item">
                                    Contemplação mensal
                                </li>

                                <li className="list-group-item">
                                    Sem juros
                                </li>

                            </ul>

                            <button className="btn btn-warning w-100">
                                Escolher Plano
                            </button>

                        </div>

                    </div>

                    <div className="col-md-4">

                        <div className="card border-0 shadow-lg h-100 p-4">

                            <h3 className="fw-bold mb-3">
                                Caminhonete
                            </h3>

                            <h1 className="text-primary fw-bold mb-4">
                                R$ 1.299
                            </h1>

                            <ul className="list-group list-group-flush mb-4">

                                <li className="list-group-item">
                                    80 parcelas
                                </li>

                                <li className="list-group-item">
                                    Assembleias automáticas
                                </li>

                                <li className="list-group-item">
                                    Atendimento premium
                                </li>

                            </ul>

                            <button className="btn btn-primary w-100">
                                Escolher Plano
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    )
}