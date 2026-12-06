import express from 'express';
import { rotas } from './rotas/index';
import { registrarRequisicao } from './middlewares/registrar-requisicao';
import { rotaNaoEncontrada } from './middlewares/rota-nao-encontrada';
import { tratarErros } from './middlewares/tratar-erros';
import { ambiente } from './config/ambiente';

// Instância principal da aplicação Express configurada com middlewares globais, rotas e tratamento de erros
export const app = express();

// Remove o cabeçalho X-Powered-By para não expor que a API usa Express
app.disable('x-powered-by');
app.use(registrarRequisicao);                           // 1. registra toda requisição
app.use(express.json({ limit: ambiente.limiteCorpo })); // 2. lê corpos JSON (limite vem do .env)

app.use(rotas);                                         // 3. todas as rotas da API

app.use(rotaNaoEncontrada);                             // 4. 404: nenhuma rota respondeu
app.use(tratarErros);                                   // 5. erros: sempre o último