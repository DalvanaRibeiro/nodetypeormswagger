import { app } from "./app";
import { AppDataSource } from "./database/data-source";

const PORT = Number(process.env.PORT) || 3000;

AppDataSource.initialize()
  .then(() => {
    console.log("Banco conectado ✅");

    app.listen(PORT, () => {
      console.log(`Servidor rodando ✅ http://localhost:${PORT}`);
      console.log(`Swagger ✅ http://localhost:${PORT}/docs`);
    });
  })
  .catch((err) => {
    console.log("Erro ao conectar no banco ❌", err);
  });