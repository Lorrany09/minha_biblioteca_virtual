import express from "express";
import cors from "cors";
import path from "path";
import livroRoutes from "./routes/livroRoutes.js";

const app = express();

app.use(cors({ origin: "http://localhost:5173" })); // porta padrão do Vite
app.use(express.json());
app.use("/uploads", express.static(path.resolve("uploads")));

app.use(livroRoutes);

// captura erros do multer (formato inválido, arquivo grande demais)
app.use((err, req, res, next) => {
    res.status(400).json({ message: err.message });
});

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));