import { Star } from "lucide-react";

export function Livro({ infoLivro }) {
    return(
        <div className="flex gap-8">
            {infoLivro.map((info) => (
                <div className="cursor-pointer">
                    <img src={info.capa} alt={`Capa do livro "${info.titulo}"`} className="w-36 h-44 rounded-lg object-cover"/>
                    <div className="flex justify-between">
                        <h3 className="w-28 break-words">{info.titulo}</h3>
                        <div className="flex gap-1">
                            <p>{info.estrelas}</p>
                            <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}