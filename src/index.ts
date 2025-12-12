import express from "express";
import morgan from "morgan";

const server = express();
server.use(express.json());
server.use(morgan("dev"));

server.get("/", (_, res) => res.send("hello"));

export { server };
