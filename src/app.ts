import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { rotas } from './rotas/index';
import { registrarRequisicao } from './middlewares/registrar-requisicao';
import { rotaNaoEncontrada } from './middlewares/rota-nao-encontrada';
import { tratarErros } from './middlewares/tratar-erros';
import { ambiente } from './config/ambiente';
import { documentacao } from './config/documentacao';

// Instância principal da aplicação Express configurada com middlewares globais, rotas, documentação e tratamento de erros
export const app = express();

// Remove o cabeçalho X-Powered-By para não expor que a API usa Express
app.disable('x-powered-by');
app.use(registrarRequisicao);                           // 1. registra toda requisição
app.use(express.json({ limit: ambiente.limiteCorpo })); // 2. lê corpos JSON (limite vem do .env)

// 3. Documentação da API: precisa vir antes das rotas e do 404, senão /docs cairia no "rota não encontrada"
// Expõe a especificação OpenAPI em JSON (útil para importar no Postman, Insomnia etc.)
app.get('/docs/openapi.json', (req, res) => {
    res.json(documentacao);
});
// Serve a interface visual do Swagger UI em /docs, montada a partir da especificação carregada
app.use('/docs', swaggerUi.serve, swaggerUi.setup(documentacao));

app.use(rotas);                                         // 4. todas as rotas da API

app.use(rotaNaoEncontrada);                             // 5. 404: nenhuma rota respondeu
app.use(tratarErros);                                   // 6. erros: sempre o último