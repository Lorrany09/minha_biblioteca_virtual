import { useEffect, useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";

export function InputFotoLivro({ value, onChange }) {
    const inputRef = useRef(null);
    const [preview, setPreview] = useState(null);

    useEffect(() => {
        if (!value) {
            setPreview(null);
            return;
        }
        const url = URL.createObjectURL(value);
        setPreview(url);
        return () => URL.revokeObjectURL(url);
    }, [value]);

    function handleChange(e) {
        const arquivo = e.target.files[0];
        if (arquivo) onChange(arquivo);
    }

    function remover(e) {
        e.stopPropagation();
        onChange(null);
        inputRef.current.value = "";
    }

    return (
        <div onClick={() => inputRef.current.click()}
            className="relative w-78 h-92 bg-corSecundaria rounded-lg overflow-hidden cursor-pointer
                       flex flex-col items-center justify-center gap-2
                       border-2 border-dashed border-corPrimaria"
        >
            {preview ? (
                <>
                    <img src={preview} alt="Capa do livro" className="w-full h-full object-cover"/>
                    <button type="button" onClick={remover} className="absolute top-2 right-2 bg-corSecundaria rounded-full p-1 cursor-pointer shadow">
                        <X className="w-5 h-5" />
                    </button>
                </>
            ) : (
                <>
                    <ImagePlus className="w-10 h-10 text-corPrimaria" />
                    <span className="text-corTexto text-sm font-medium text-center px-2">
                        Clique para adicionar a capa
                    </span>
                </>
            )}
            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                onChange={handleChange}
                className="hidden"
            />
        </div>
    );
}