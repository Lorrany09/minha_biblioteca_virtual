import { Router } from "express";
import { upload } from "../middlewares/upload.js";
import { cadastrarLivro } from "../controllers/livroController.js";

const router = Router();

// "capa" precisa ser o mesmo nome usado no formData.append("capa", ...)
router.post("/livros", upload.single("capa"), cadastrarLivro);

export default router;