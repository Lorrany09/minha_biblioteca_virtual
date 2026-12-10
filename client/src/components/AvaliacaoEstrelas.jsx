import { useState } from "react";
import { Star } from "lucide-react";

export function AvaliacaoEstrelas({ value = 0, onChange, total = 5 }) {
    const [hover, setHover] = useState(0);
    return (
        <div className="flex gap-1 bg-corPrimaria p-6 pl-10 pr-10 w-113 rounded-full" onMouseLeave={() => setHover(0)}>
            {Array.from({ length: total }, (_, i) => {
                const numero = i + 1;
                const preenchida = numero <= (hover || value);

                return (
                    <button
                        key={numero}
                        type="button"
                        onClick={() => onChange(numero)}
                        onMouseEnter={() => setHover(numero)}
                        className="cursor-pointer"
                    >
                        <Star
                            className={`w-18 h-18 ${
                                preenchida
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-yellow-400"
                            }`}
                        />
                    </button>
                );
            })}
        </div>
    );
}