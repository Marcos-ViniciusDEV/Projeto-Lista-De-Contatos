import express from "express";
import helmet from "helmet";
import router from "./routes";
import pingRouter from "./routes/Ping";
import Contatos from "./routes/index";

const server = express();
server.use(helmet());
server.use(express.json());
server.use(express.urlencoded({ extended: true }));

server.use("/", router);
server.use("/", pingRouter);
server.use("/", Contatos);

server.listen(3000, () => {
  console.log("Servidor Rodandando: http://localhost:3000");
});
