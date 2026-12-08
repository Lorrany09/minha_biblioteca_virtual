import fs from "fs";
import { prisma } from "../lib/prisma.js";

export async function cadastrarLivro(req, res) {
    const { titulo, autor, avaliacao, estrelas } = req.body;
    const nota = Number(estrelas);

    // se a validação falhar, apaga a imagem que o multer já salvou
    const removerArquivo = () => {
        if (req.file) fs.unlink(req.file.path, () => {});
    };

    if (!titulo?.trim() || !autor?.trim() || !avaliacao?.trim()) {
        removerArquivo();
        return res.status(400).json({ message: "Título, autor e avaliação são obrigatórios." });
    }

    if (!Number.isInteger(nota) || nota < 1 || nota > 5) {
        removerArquivo();
        return res.status(400).json({ message: "A nota deve ser um número inteiro de 1 a 5." });
    }

    try {
        const livro = await prisma.livro.create({
            data: {
                titulo: titulo.trim(),
                autor: autor.trim(),
                avaliacao: avaliacao.trim(),
                estrelas: nota,
                capa: req.file ? `/uploads/${req.file.filename}` : null,
            },
        });

        return res.status(201).json(livro);
    } catch (error) {
        console.error(error);
        removerArquivo();
        return res.status(500).json({ message: "Erro ao cadastrar o livro." });
    }
}