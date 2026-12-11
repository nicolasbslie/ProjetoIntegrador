import "reflect-metadata";
import { DataSource } from "typeorm";
import * as dotenv from 'dotenv';

import { User } from "../models/User";
import { Categoria } from "../models/Categoria";
import { Receita } from "../models/Receita";
import { Gasto } from "../models/Gasto";
import { Meta } from "../models/Meta"

dotenv.config();

export const AppDataSource = new DataSource({
    type: "mysql",

    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),

    username: process.env.DB_USER,
    password: process.env.DB_PWD,

    database: process.env.DB_NAME,

    // MySQL em nuvem (Aiven, TiDB, etc.) normalmente exige SSL: DB_SSL=true
    ssl: process.env.DB_SSL === "true" ? { rejectUnauthorized: true } : undefined,

    // Cria/atualiza tabelas automaticamente. Ok para o 1º deploy;
    // depois defina DB_SYNCHRONIZE=false em produção.
    synchronize: process.env.DB_SYNCHRONIZE !== "false",
    logging: false,

    entities: [
        User,
        Categoria,
        Receita,
        Gasto,
        Meta
    ],

    migrations: [],
    subscribers: []
});