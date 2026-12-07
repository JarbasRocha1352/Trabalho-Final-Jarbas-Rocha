import { Router } from 'express';
import * as controller from '../controllers/filmes.controller';
import { exigirJson } from '../middlewares/exigir-json';
import { metodoNaoPermitido } from '../middlewares/metodo-nao-permitido';

// Instância do roteador responsável pelos endpoints relacionados a filmes
export const filmesRotas = Router();

// Rota para consultar estatísticas agregadas dos filmes
filmesRotas.get('/estatisticas', controller.estatisticas);

// Rotas da coleção base (/filmes): suporta listagem (GET), 
// criação exigindo JSON (POST) e bloqueia outros métodos com 405
filmesRotas.route('/')
    .get(controller.listar)
    .post(exigirJson, controller.criar)
    .all(metodoNaoPermitido);

// Rotas de um filme específico por ID (/filmes/:id): suporta busca, 
// substituição completa, atualização parcial e remoção, bloqueando outros métodos com 405
filmesRotas.route('/:id')
    .get(controller.buscar)
    .put(exigirJson, controller.substituir)
    .patch(exigirJson, controller.atualizar)
    .delete(controller.remover)
    .all(metodoNaoPermitido);