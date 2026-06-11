'use client'

import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Loading from "../../components/loading";
import ApiClient from "@/utils/apiClient";

export default function HomeUsuario() {

    const [lista, setLista] = useState([]);
    const [loading, setLoading] = useState(true);

    async function carregarUsuarios() {
        const response = await ApiClient.get("usuario");

        if (response) {
            setLista(response);
        }

        setLoading(false);
    }

    async function excluir(id) {
        if (!confirm("Deseja realmente excluir este usuário?")) {
            return;
        }

        let resposta = await ApiClient.delete("usuario/" + id);

        if (resposta) {
            toast.success(resposta.msg);
            carregarUsuarios();
        }
    }

    useEffect(() => {
        carregarUsuarios();
    }, []);

    function pegarId(u) {
        return u.id || u.usu_id;
    }

    function pegarNome(u) {
        return u.nome || u.usu_nome;
    }

    function pegarEmail(u) {
        return u.email || u.usu_email;
    }

    function pegarAtivo(u) {
        return u.ativo || u.Ativo || u.usu_ativo;
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
                <div>
                    <h1
                        className="h3 mb-1"
                        style={{
                            color: "#1f3c88",
                            fontWeight: 800
                        }}
                    >
                        Usuários
                    </h1>

                    <p className="text-muted mb-0">
                        Gerencie os usuários cadastrados no sistema.
                    </p>
                </div>

                <Link
                    className="btn btn-primary"
                    href="/sistema/usuario/cadastrar"
                >
                    <i className="fas fa-plus mr-2"></i>
                    Cadastrar Usuário
                </Link>
            </div>

            <div
                className="card shadow border-0"
                style={{
                    borderRadius: 20
                }}
            >
                <div className="card-body p-4">
                    {
                        loading ? (
                            <div className="text-center py-5">
                                <Loading />
                            </div>
                        ) : lista.length > 0 ? (
                            <div className="table-responsive">
                                <table className="table table-hover align-middle">
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Nome</th>
                                            <th>E-mail</th>
                                            <th>Status</th>
                                            <th className="text-right">Ações</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {
                                            lista.map((value) => (
                                                <tr key={pegarId(value)}>
                                                    <td>{pegarId(value)}</td>

                                                    <td>
                                                        <strong>
                                                            {pegarNome(value)}
                                                        </strong>
                                                    </td>

                                                    <td>{pegarEmail(value)}</td>

                                                    <td>
                                                        {
                                                            pegarAtivo(value) === "S" ? (
                                                                <span className="badge bg-success">
                                                                    Ativo
                                                                </span>
                                                            ) : (
                                                                <span className="badge bg-danger">
                                                                    Inativo
                                                                </span>
                                                            )
                                                        }
                                                    </td>

                                                    <td className="text-right">
                                                        <Link
                                                            href={"/sistema/usuario/alterar/" + pegarId(value)}
                                                            className="btn btn-sm btn-outline-primary mr-2"
                                                        >
                                                            <i className="fas fa-pen"></i>
                                                        </Link>

                                                        <button
                                                            onClick={() => excluir(pegarId(value))}
                                                            className="btn btn-sm btn-outline-danger"
                                                        >
                                                            <i className="fas fa-trash"></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        }
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="text-center py-5">
                                <i
                                    className="fas fa-users mb-4"
                                    style={{
                                        fontSize: 60,
                                        color: "#1f3c88"
                                    }}
                                ></i>

                                <h3 className="fw-bold">
                                    Nenhum usuário cadastrado
                                </h3>

                                <p className="text-muted">
                                    Cadastre o primeiro usuário para começar.
                                </p>

                                <Link
                                    href="/sistema/usuario/cadastrar"
                                    className="btn btn-primary mt-3"
                                >
                                    Cadastrar Usuário
                                </Link>
                            </div>
                        )
                    }
                </div>
            </div>
        </div>
    );
}