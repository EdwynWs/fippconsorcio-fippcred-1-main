export default function Beneficios() {
    return (
        <section className="py-5 bg-light" id="beneficios">
            <div className="container">
                <div className="text-center mb-5">
                    <h2 className="section-title">Vantagens do Consórcio</h2>
                    <p className="section-subtitle">
                        Uma forma moderna, segura e organizada de participar de consórcios
                    </p>
                </div>

                <div className="row g-4">
                    {[
                        ["fa-solid fa-percent", "Sem Juros", "Parcelas acessíveis para conquistar seu veículo."],
                        ["fa-solid fa-users", "Assembleias", "Sorteios mensais realizados de forma organizada."],
                        ["fa-solid fa-bolt", "Processo Simples", "Compra de cotas e acompanhamento pela plataforma."],
                        ["fa-solid fa-laptop", "100% Online", "Gerencie consórcios, cotas e pagamentos pelo sistema."]
                    ].map((item, index) => (
                        <div className="col-12 col-md-6 col-lg-3" key={index}>
                            <div className="card feature-card p-4 h-100">
                                <div className="icon-box">
                                    <i className={item[0]}></i>
                                </div>
                                <h4 className="fw-bold">{item[1]}</h4>
                                <p className="text-muted mb-0">{item[2]}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}