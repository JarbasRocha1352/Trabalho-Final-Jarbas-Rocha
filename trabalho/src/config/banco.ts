import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client";
import { ambiente } from "./ambiente";

//O ADAPTADOR FAZ A CONEXÃO COM MYSQL USANDO URL DO .ENV 
const adaptador = new PrismaMariaDb(ambiente.databaseUrl);
// Uma única instância para toda a aplicação
export const prisma = new PrismaClient({ adapter: adaptador });