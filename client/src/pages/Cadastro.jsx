import { useState } from "react";
import { AvaliacaoEstrelas } from "../components/AvaliacaoEstrelas";
import { InputFotoLivro } from "../components/InputFotoLivro";
import { cadastrarLivro } from "../services/livroService";

export function Cadastro() {
    const [estrelas, setEstrelas] = useState(0);
    const [capa, setCapa] = useState(null);
    const [titulo, setTitulo] = useState("");
    const [autor, setAutor] = useState("");
    const [avaliacao, setAvaliacao] = useState("");
    const [enviando, setEnviando] = useState(false);
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState("");

    const ajustarAltura = (e) => {
        const textarea = e.target;
        textarea.style.height = "auto";
        textarea.style.height = `${textarea.scrollHeight}px`;
    };

    const limparFormulario = () => {
        setTitulo("");
        setAutor("");
        setAvaliacao("");
        setEstrelas(0);
        setCapa(null);
    };

    const handleEnviar = async () => {
        setErro("");
        setSucesso("");

        if (!titulo.trim() || !autor.trim() || !avaliacao.trim()) {
            setErro("Preencha título, autor e avaliação.");
            return;
        }
        if (estrelas === 0) {
            setErro("Selecione uma nota de 1 a 5 estrelas.");
            return;
        }

        try {
            setEnviando(true);
            await cadastrarLivro({
                titulo: titulo.trim(),
                autor: autor.trim(),
                avaliacao: avaliacao.trim(),
                estrelas,
                capa,
            });
            setSucesso("Livro cadastrado com sucesso!");
            limparFormulario();
        } catch (e) {
            setErro(e.message);
        } finally {
            setEnviando(false);
        }
    };

    const inputClass = "bg-white overflow-hidden resize-none w-full appearance-none rounded-lg p-3 pl-3 outline-none";

    return (
        <main className="bg-[#fad7fa] flex-1 flex flex-col items-start p-4">
            <div className="flex mx-auto px-4 py-6 justify-center gap-40">
                <div className="flex flex-col gap-4">
                    <InputFotoLivro value={capa} onChange={setCapa} />
                    <div>
                        <label htmlFor="titulo" className="mb-1 font-medium">Título do livro</label>
                        <input
                            id="titulo"
                            type="text"
                            value={titulo}
                            onChange={(e) => setTitulo(e.target.value)}
                            className={inputClass}
                        />
                    </div>
                    <div>
                        <label htmlFor="autor" className="mb-1 font-medium">Autor</label>
                        <input
                            id="autor"
                            type="text"
                            value={autor}
                            onChange={(e) => setAutor(e.target.value)}
                            className={inputClass}
                        />
                    </div>
                </div>
                <div className="flex flex-col gap-4 items-center">
                    <AvaliacaoEstrelas value={estrelas} onChange={setEstrelas} />
                    <div className="w-140">
                        <label htmlFor="avaliacao" className="mb-1 font-medium">Avaliação sincera</label>
                        <textarea
                            id="avaliacao"
                            rows="1"
                            value={avaliacao}
                            onChange={(e) => setAvaliacao(e.target.value)}
                            onInput={ajustarAltura}
                            className={`${inputClass} min-h-80`}
                        />
                    </div>
                    {erro && <p className="text-red-600 text-sm">{erro}</p>}
                    {sucesso && <p className="text-green-700 text-sm">{sucesso}</p>}
                    <button
                        onClick={handleEnviar}
                        disabled={enviando}
                        className="bg-[#fc32b2] text-white w-36 rounded-full h-10 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {enviando ? "Enviando..." : "Enviar"}
                    </button>
                </div>
            </div>
        </main>
    );
}