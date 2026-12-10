import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export function BotaoTema() {
    const [escuro, setEscuro] = useState(
        () =>
            localStorage.getItem("tema") === "escuro" ||
            (!localStorage.getItem("tema") &&
                window.matchMedia("(prefers-color-scheme: dark)").matches)
    );

    useEffect(() => {
        document.documentElement.classList.toggle("dark", escuro);
        localStorage.setItem("tema", escuro ? "escuro" : "claro");
    }, [escuro]);

    return (
        <button
            onClick={() => setEscuro(!escuro)}
            aria-label={escuro ? "Ativar modo claro" : "Ativar modo escuro"}
            className="relative flex items-center justify-center size-10 rounded-full
                       text-white shadow-md cursor-pointer
                       transition hover:scale-110 active:scale-95"
        >
            <Sun
                className={`absolute transition-all duration-500
                    ${escuro ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"}`}
                size={20}
            />
            <Moon
                className={`absolute transition-all duration-500
                    ${escuro ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"}`}
                size={20}
            />
        </button>
    );
}