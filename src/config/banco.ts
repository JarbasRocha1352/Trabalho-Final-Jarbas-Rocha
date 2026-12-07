import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client";
import { ambiente } from "./ambiente";

// Cria o adaptador de conexão com o MySQL/MariaDB usando a URL do .env
const adaptador = new PrismaMariaDb(ambiente.databaseUrl);

// Exporta uma única instância do PrismaClient para ser reutilizada em toda a aplicação
export const prisma = new PrismaClient({ adapter: adaptador });