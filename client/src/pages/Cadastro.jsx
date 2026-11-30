import { useState } from "react";
import { AvaliacaoEstrelas } from "../components/AvaliacaoEstrelas";
import { InputFotoLivro } from "../components/InputFotoLivro";

export function Cadastro() {
    const [estrelas, setEstrelas] = useState(0);
    const [capa, setCapa] = useState(null);

    const ajustarAltura = (e) => {
        const textarea = e.target;
        textarea.style.height = "auto";
        textarea.style.height = `${textarea.scrollHeight}px`;
    };
    return (
        <main className="bg-[#fad7fa] flex-1 flex flex-col items-start p-4">
            <div className="flex mx-auto px-4 py-6 justify-center gap-40">
                <div className="flex flex-col gap-4">
                    <InputFotoLivro value={capa} onChange={setCapa} />
                    <div>
                        <label className="mb-1 font-medium">Titulo do livro</label>
                        <input type="text" className="bg-white overflow-hidden resize-none w-full appearance-none rounded-lg p-3 pl-3 outline-none"/>
                    </div>
                    <div>
                        <label className="mb-1 font-medium">Autor</label>
                        <input type="text" className="bg-white overflow-hidden resize-none w-full appearance-none rounded-lg p-3 pl-3 outline-none"/>
                    </div>
                </div>
                <div className="flex flex-col gap-4 items-center">
                    <AvaliacaoEstrelas value={estrelas} onChange={setEstrelas} />
                    <div className="w-140">
                        <label className="mb-1 font-medium">Avaliação sincera</label>
                        <textarea
                            rows="1"
                            onInput={ajustarAltura}
                            className="bg-white overflow-hidden resize-none w-full appearance-none rounded-lg p-3 pl-3 outline-none min-h-80"
                        />
                    </div>
                    <button className="bg-[#fc32b2] text-white w-36 rounded-full h-10 cursor-pointer">Enviar</button>
                </div>
            </div>
        </main>
    );
}