const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export async function cadastrarLivro({ titulo, autor, avaliacao, estrelas, capa }) {
    const formData = new FormData();
    formData.append("titulo", titulo);
    formData.append("autor", autor);
    formData.append("avaliacao", avaliacao);
    formData.append("estrelas", estrelas);

    if (capa) {
        formData.append("capa", capa); // objeto File
    }

    const resposta = await fetch(`${API_URL}/livros`, {
        method: "POST",
        body: formData,
        // NÃO defina Content-Type: o navegador coloca o boundary automaticamente
    });

    if (!resposta.ok) {
        const erro = await resposta.json().catch(() => ({}));
        throw new Error(erro.message || "Erro ao cadastrar o livro");
    }

    return resposta.json();
}