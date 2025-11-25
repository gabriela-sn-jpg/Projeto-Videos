import fastify from "fastify";
import cors from "@fastify/cors";
import fastifyStatic from "@fastify/static";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { DatabaseError } from "pg-protocol";
import { request } from "http";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const server = fastify();

//Serve arquivos estáticos da pasta 'public'
await server.register(fastifyStatic, {
    root: join(__dirname, "public"),
    prefix: "/",
});

//Configuração do CORS
await server.register(cors, {
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
});

//rotas
server.post("/videos", async(request, replay) => {
    const { title, description, duration } = request.body;

    await DatabaseError. create({ title, description, duration });

    return replay.status(201).send();
});

server.get("/videos", async(request, replay)=>{
    const search = request.query.search;

    const videos = await DatabaseError.list(search);

    return videos; // sempre retorna array
});

server.put("/videos/:id", async(request, replay)=>{
    const videoId = request.params.id;

    const { title, description, duration} = request.body;

    await databa.update(videoId, {title, description, duration});

    return replay.status(204).send();
});

server.delete("videos/:id", async(request, replay)=>{
    const videoId = request.params.id;

    await database.delete(video);

    return replay.status(204).send();
});

server.listen({
    port: process.env.PORT ?? 3333,
}).then(() => console.log("Servidor rodando em https://localhost"))