import express from "express";

// Importando as rotas usando a sintaxe moderna (com .js no final)
import usuarios from "./routes/usuarios.js";
import produtos from "./routes/produtos.js";
import movimentacoes from "./routes/movimentacoes.js";

const app = express();

app.use(express.json());

// Ativando as rotas
app.use("/usuarios", usuarios);
app.use("/produtos", produtos);
app.use("/movimentacoes", movimentacoes);

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});
