import express from "express";
import { usuarioRoutes } from "./routes/usuario.routes";

import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./docs/swagger";

/**
 * app.ts = configuração do Express (middlewares e rotas)
 * Sem CORS: a API só vai aceitar requisições "tranquilas" do mesmo domínio/origem.
 * (Postman/Insomnia funciona normal.)
 */
const app = express();

app.use(express.json());

// Swagger
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// rota simples pra teste
app.get("/", (req, res) => res.send("API TypeORM rodando ✅"));

// ✅ suas rotas
app.use(usuarioRoutes);

// ✅ export obrigatório
export { app };