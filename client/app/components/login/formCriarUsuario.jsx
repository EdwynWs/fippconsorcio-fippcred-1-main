'use client'

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import toast from "react-hot-toast";

export default function FormUsuario() {

    const router = useRouter();

    const nome = useRef("");
    const email = useRef("");
    const senha = useRef("");
    const ativo = useRef();

    async function gravar() {

        if (
            nome.current.value !== "" &&
            email.current.value !== "" &&
            senha.current.value !== "" &&
            ativo.current.value !== ""
        ) {

            let response = await fetch("http://localhost:5001/usuario", {
                method: "POST",
                credentials: "include",
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify({
                    usuarioNome: nome.current.value,
                    usuarioEmail: email.current.value,
                    usuarioSenha: senha.current.value,
                    usuarioAtivo: ativo.current.value
                })
            });

            let corpo = await response.json();

            if (response.ok) {
                toast.success(corpo.msg);
                router.push("/login");
            }
            else {
                toast.error(corpo.msg);
            }
        }
        else {
            toast.error("Preencha todos os campos.");
        }
    }

    return (
        <>
            <div className="form-group">
                <label>Nome</label>
                <input
                    ref={nome}
                    type="text"
                    className="form-control"
                    placeholder="Digite seu nome"
                />
            </div>

            <div className="form-group">
                <label>E-mail</label>
                <input
                    ref={email}
                    type="email"
                    className="form-control"
                    placeholder="Digite seu e-mail"
                />
            </div>

            <div className="form-group">
                <label>Senha</label>
                <input
                    ref={senha}
                    type="password"
                    className="form-control"
                    placeholder="Digite sua senha"
                />
            </div>

            <div className="form-group">
                <label>Ativo</label>

                <select
                    ref={ativo}
                    className="form-control"
                >
                    <option value="">Selecione</option>
                    <option value="1">Sim</option>
                    <option value="0">Não</option>
                </select>
            </div>

            <div className="form-actions">
                <button
                    onClick={gravar}
                    className="btn-confirmar"
                >
                    Confirmar
                </button>

                <Link
                    href="/"
                    className="btn-voltar"
                >
                    Voltar
                </Link>
            </div>
        </>
    );
}