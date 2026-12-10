import { BotaoTema } from "../components/BotaoTema";

export function Header() {
    return (
        <header className='bg-corTerciaria flex items-center h-25'>
            <div className="flex m-4">
                <h1 className="text-corTexto text-3xl font-bold">Minha Biblioteca Pessoal</h1>
                <div>
                    <BotaoTema className="relative left-20" /> 
                </div>
            </div>
        </header>
    );
}