import { sql } from "./sql.js";

async function criarTabela(){
    try{
        await sql`
            CREATE TABLE IF NOT EXISTIS videos(
                id UUID PRIMARY KEY,
                title TEXT NOT NULL,
                description TEXT NOT NULL,
                duration INTEGER NOT NULL
            );
        `;
        console.log("Tabela 'videos' criada co sucesso!");
    }catch(err){
        console.log("Erro ao criar a tabela 'videos':",err);
    }finally{
        process.exit();
    }
}

criarTabela();